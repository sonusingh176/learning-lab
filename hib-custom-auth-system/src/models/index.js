// import User from "./User.js";
// import UserSession from "./UserSession.js";


 // One user can have multiple sessions across devices
// User.hasMany(UserSession, { foreignKey: 'user_id', as: 'sessions' });

 // Every session belongs to one user
// UserSession.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// export { User, UserSession };

// =======================

import sequelize from "../config/database.js";
import defineUser from "./User.js";
import defineUserSession from "./UserSession.js";

const User = defineUser(sequelize);
const UserSession = defineUserSession(sequelize);

// One user has many sessions (one per device login)
User.hasMany(UserSession, { foreignKey: "userId", as: "sessions" });
UserSession.belongsTo(User, { foreignKey: "userId", as: "user" });

export { sequelize, User, UserSession };