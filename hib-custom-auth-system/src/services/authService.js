// import bcrypt from "bcryptjs";
// import { randomUUID } from "crypto";

// import {  sequelize, User, UserSession } from "../models/index.js"

// import {
//     generateAccessToken,
//     generateRefreshToken,
//     hashRefreshToken,
//     getRefreshExpiry,
// } from "../utils/token.js";




// export const login = async (email, password, metadata) => {

//     // Step 1: Find user by email
//     const user = await User.findOne({
//         where: { email },
//     })

//     if (!user) {
//         throw new Error("Invalid email or password");
//     }

//     // Step 2: Compare entered password with bcrypt hash
//     const isPasswordValid = await bcrypt.compare(password, user.password);

//     if (!isPasswordValid) {
//         throw new Error("Invalid email or password");
//     }

//     // Step 3: Generate access and refresh tokens
//     const accessToken = generateAccessToken(user);
//     const refreshToken = generateRefreshToken();

//     // Step 4: Hash refresh token before storing
//     const tokenHash = hashRefreshToken(refreshToken)

//     // Step 5: Create a new family for this device login
//     const familyId = randomUUID();

//     // Step 6: Save session information in MySQL
//     await UserSession.create({
//         user_id: user.id,
//         tokenHash,
//         familyId,
//         deviceInfo: metadata.deviceInfo,
//         ipAddress: metadata.ipAddress,
//         expiresAt: getRefreshExpiry(),
//         lastUsedAt: new Date(),
//     })

//     // Step 7: Return tokens to the controller
//     return {
//         accessToken,
//         refreshToken,
//         user: {
//             id: user.id,
//             name: user.name,
//             email: user.email,
//         },
//     };
// };

// export const rotateRefreshToken = async (refreshToken) => {

//   // Step 1: Hash the refresh token received from client
//   const tokenHash = hashRefreshToken(refreshToken);

//   // Step 2: Start database transaction
//   return sequelize.transaction(async (transaction) => {

//     // Step 3: Find the matching session and lock its row
//     const session = await UserSession.findOne({
//       where: { tokenHash },
//       transaction,
//       lock: transaction.LOCK.UPDATE,
//     });

//     if (!session) {
//       throw new Error("Invalid refresh token");
//     }

//     // Step 4: Check whether token has already been revoked
//     if (session.revokedAt) {

//       // If an already-rotated token is reused,
//       // revoke all sessions belonging to its family.
//       if (session.revokedReason === "rotated") {

//         await UserSession.update(
//           {
//             revokedAt: new Date(),
//             revokedReason: "reuse_detected",
//           },
//           {
//             where: {
//               familyId: session.familyId,
//               revokedAt: null,
//             },
//             transaction,
//           }
//         );
//       }

//       throw new Error("Refresh token reuse detected");
//     }

//     // Step 5: Check refresh token expiration
//     if (new Date(session.expiresAt) <= new Date()) {
//       session.revokedAt = new Date();
//       session.revokedReason = "expired";

//       await session.save({ transaction });

//       throw new Error("Refresh token expired");
//     }

//     // Step 6: Generate new access and refresh tokens
//     const user = await User.findByPk(session.userId, {
//       transaction,
//     });

//     if (!user) {
//       throw new Error("User not found");
//     }

//     const newAccessToken = generateAccessToken(user);
//     const newRefreshToken = generateRefreshToken();

//     // Step 7: Revoke old refresh token
//     session.revokedAt = new Date();
//     session.revokedReason = "rotated";

//     await session.save({ transaction });

//     // Step 8: Create new refresh token in the same family
//     await UserSession.create(
//       {
//         userId: session.userId,
//         tokenHash: hashRefreshToken(newRefreshToken),
//         familyId: session.familyId,
//         deviceInfo: session.deviceInfo,
//         ipAddress: session.ipAddress,
//         expiresAt: getRefreshExpiry(),
//         lastUsedAt: new Date(),
//       },
//       { transaction }
//     );

//     // Step 9: Return new credentials
//     return {
//       accessToken: newAccessToken,
//       refreshToken: newRefreshToken,
//     };
//   });
// };

// export const logout = async (refreshToken) => {

//   const tokenHash = hashRefreshToken(refreshToken);

//   // Find the session using refresh token hash
//   const session = await UserSession.findOne({
//     where: {
//       tokenHash,
//       revokedAt: null,
//     },
//   });

//   if (!session) {
//     return;
//   }

//   // Revoke only this device's session
//   session.revokedAt = new Date();
//   session.revokedReason = "logout";

//   await session.save();
// };




// export const logoutAll = async (userId) => {

//   // Revoke all active sessions belonging to the user
//   await UserSession.update(
//     {
//       revokedAt: new Date(),
//       revokedReason: "logout_all",
//     },
//     {
//       where: {
//         userId,
//         revokedAt: null,
//       },
//     }
//   );
// };


// export const revokeUserSessions = async (userId, reason = "password_changed") => {

//   await UserSession.update(
//     {
//       revokedAt: new Date(),
//       revokedReason: reason,
//     },
//     {
//       where: {
//         userId,
//         revokedAt: null,
//       },
//     }
//   );
// };

// ======================================


import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { sequelize, User, UserSession } from "../models/index.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  getRefreshExpiry,
} from "../utils/token.js";

export const login = async (email, password, metadata) => {
  const user = await User.findOne({ where: { email } });
  // Same message for unknown email and wrong password, on purpose
  if (!user) throw new Error("Invalid email or password");

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) throw new Error("Invalid email or password");

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken();

  await UserSession.create({
    userId: user.id,
    tokenHash: hashRefreshToken(refreshToken), // store the hash, never the raw token
    familyId: randomUUID(),                    // new family for this device login
    deviceInfo: metadata.deviceInfo,
    ipAddress: metadata.ipAddress,
    expiresAt: getRefreshExpiry(),
    lastUsedAt: new Date(),
  });

  return {
    accessToken,
    refreshToken,
    user: { id: user.id, name: user.name, email: user.email },
  };
};

export const rotateRefreshToken = async (refreshToken) => {
  const tokenHash = hashRefreshToken(refreshToken);

  // Transaction + row lock: two requests with the same token can't both succeed
  return sequelize.transaction(async (transaction) => {
    const session = await UserSession.findOne({
      where: { tokenHash },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!session) throw new Error("Invalid refresh token");

    if (session.revokedAt) {
      // A spent token is being reused: revoke the whole family
      if (session.revokedReason === "rotated") {
        await UserSession.update(
          { revokedAt: new Date(), revokedReason: "reuse_detected" },
          { where: { familyId: session.familyId, revokedAt: null }, transaction }
        );
      }
      throw new Error("Refresh token reuse detected");
    }

    if (new Date(session.expiresAt) <= new Date()) {
      session.revokedAt = new Date();
      session.revokedReason = "expired";
      await session.save({ transaction });
      throw new Error("Refresh token expired");
    }

    const user = await User.findByPk(session.userId, { transaction });
    if (!user) throw new Error("User not found");

    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken();

    session.revokedAt = new Date();
    session.revokedReason = "rotated";
    await session.save({ transaction });

    await UserSession.create(
      {
        userId: session.userId,
        tokenHash: hashRefreshToken(newRefreshToken),
        familyId: session.familyId,
        deviceInfo: session.deviceInfo,
        ipAddress: session.ipAddress,
        expiresAt: getRefreshExpiry(),
        lastUsedAt: new Date(),
      },
      { transaction }
    );

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  });
};

export const logout = async (refreshToken) => {
  const session = await UserSession.findOne({
    where: { tokenHash: hashRefreshToken(refreshToken), revokedAt: null },
  });
  if (!session) return;

  session.revokedAt = new Date();
  session.revokedReason = "logout";
  await session.save();
};

export const logoutAll = async (userId) => {
  await UserSession.update(
    { revokedAt: new Date(), revokedReason: "logout_all" },
    { where: { userId, revokedAt: null } }
  );
};

export const revokeUserSessions = async (userId, reason = "password_changed") => {
  await UserSession.update(
    { revokedAt: new Date(), revokedReason: reason },
    { where: { userId, revokedAt: null } }
  );
};