// import {
//   login as loginService,
//   rotateRefreshToken,
//   logout as logoutService,
//   logoutAll as logoutAllService,
// } from "../services/authService.js";

// import { authenticate } from "../middleware/authMiddleware.js";



// const isWebClient = (req) =>
//   req.headers["x-client-type"] === "web";

// const setRefreshCookie = (res, token) => {
//   res.cookie("hib_rt", token, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "strict",
//     maxAge: 30 * 24 * 60 * 60 * 1000,
//     path: "/auth",
//   });
// };

// const clearRefreshCookie = (res) => {
//   res.clearCookie("hib_rt", {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "strict",
//     path: "/auth",
//   });
// };



// export async function login(req, res) {

//   try {
//     const { email, password } = req.body;

//     const result = await loginService(email, password, {
//       deviceInfo: req.headers["user-agent"],
//       ipAddress: req.ip,
//     })

//     // Web client receives refresh token in cookie
//     if (isWebClient(req)) {
//       setRefreshCookie(res, result.refreshToken);
//     }

//     res.json({
//       message: "Login successful",

//       // Access token is returned to both clients
//       accessToken: result.accessToken,

//       // Mobile client receives refresh token in response
//       ...(isWebClient(req)
//         ? {}
//         : { refreshToken: result.refreshToken }),

//       user: result.user,
//     });



//   } catch (error) {
//     res.status(401).json({
//       message: error.message,
//     });
//   }

// }


// export async function refresh(req, res) {


//   try {

//     // Web gets token from cookie.
//     // Mobile sends token in request body.
//     const refreshToken =
//       req.cookies?.hib_rt || req.body.refreshToken;

//     if (!refreshToken) {
//       return res.status(401).json({
//         message: "Refresh token required",
//       });
//     }

//     // Rotate old refresh token and issue new credentials
//     const result = await rotateRefreshToken(refreshToken);

//     // Update web cookie with new refresh token
//     if (isWebClient(req)) {
//       setRefreshCookie(res, result.refreshToken);
//     }

//     res.json({
//       accessToken: result.accessToken,

//       // Return refresh token to mobile clients
//       ...(isWebClient(req)
//         ? {}
//         : { refreshToken: result.refreshToken }),
//     });

//   } catch (error) {

//     clearRefreshCookie(res);

//     res.status(401).json({
//       message: error.message,
//     });
//   }

// }


// export async function logout(req, res) {
//   try {

//     const refreshToken =
//       req.cookies?.hib_rt || req.body.refreshToken;

//     if (refreshToken) {
//       await logout(refreshToken);
//     }

//     // Remove refresh token cookie from web browser
//     clearRefreshCookie(res);

//     res.json({
//       message: "Logged out successfully",
//     });

//   } catch (error) {

//     res.status(500).json({
//       message: "Logout failed",
//     });
//   }
// }


// export const logoutAll = async (req, res) => {
//   try {

//     // User ID comes from verified JWT
//     await logoutAll(req.user.id);

//     clearRefreshCookie(res);

//     res.json({
//       message: "Logged out from all devices",
//     });

//   } catch (error) {

//     res.status(500).json({
//       message: "Something went wrong",
//     });
//   }
// }


import {
  login as loginService,
  rotateRefreshToken,
  logout as logoutService,
  logoutAll as logoutAllService,
} from "../services/authService.js";

const isWebClient = (req) => req.headers["x-client-type"] === "web";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/auth",
};

const setRefreshCookie = (res, token) => {
  res.cookie("hib_rt", token, { ...cookieOptions, maxAge: 30 * 24 * 60 * 60 * 1000 });
};

const clearRefreshCookie = (res) => {
  res.clearCookie("hib_rt", cookieOptions);
};

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    const result = await loginService(email, password, {
      deviceInfo: req.headers["user-agent"],
      ipAddress: req.ip,
    });

    // Web: refresh token goes in an httpOnly cookie. Mobile: in the body.
    if (isWebClient(req)) setRefreshCookie(res, result.refreshToken);

    res.json({
      message: "Login successful",
      accessToken: result.accessToken,
      ...(isWebClient(req) ? {} : { refreshToken: result.refreshToken }),
      user: result.user,
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}

export async function refresh(req, res) {
  try {
    const refreshToken = req.cookies?.hib_rt || req.body?.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token required" });
    }

    const result = await rotateRefreshToken(refreshToken);

    if (isWebClient(req)) setRefreshCookie(res, result.refreshToken);

    res.json({
      accessToken: result.accessToken,
      ...(isWebClient(req) ? {} : { refreshToken: result.refreshToken }),
    });
  } catch (error) {
    clearRefreshCookie(res);
    res.status(401).json({ message: error.message });
  }
}

export async function logout(req, res) {
  try {
    const refreshToken = req.cookies?.hib_rt || req.body?.refreshToken;

    if (refreshToken) await logoutService(refreshToken);

    clearRefreshCookie(res);
    res.json({ message: "Logged out successfully" });
  } catch {
    res.status(500).json({ message: "Logout failed" });
  }
}

export async function logoutAll(req, res) {
  try {
    await logoutAllService(req.user.id);

    clearRefreshCookie(res);
    res.json({ message: "Logged out from all devices" });
  } catch {
    res.status(500).json({ message: "Something went wrong" });
  }
}