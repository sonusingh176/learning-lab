import { DataTypes } from "sequelize";

export default (sequelize) =>
  sequelize.define(
    "UserSession",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      userId: { type: DataTypes.INTEGER, allowNull: false },
      // SHA-256 hex of the refresh token. The raw token is never stored.
      tokenHash: { type: DataTypes.STRING(64), allowNull: false, unique: true },
      deviceInfo: { type: DataTypes.TEXT },
      ipAddress: { type: DataTypes.STRING(64) },
      expiresAt: { type: DataTypes.DATE, allowNull: false },
      // Same value for every token rotated from one login
      familyId: { type: DataTypes.UUID, allowNull: false },
      // null means the session is live
      revokedAt: { type: DataTypes.DATE, allowNull: true },
      revokedReason: { type: DataTypes.STRING(40), allowNull: true },
      lastUsedAt: { type: DataTypes.DATE },
    },
    // underscored: true maps userId -> user_id, tokenHash -> token_hash, etc.
    // timestamps: true creates and fills created_at / updated_at automatically.
    { tableName: "user_sessions", timestamps: true, underscored: true }
  );