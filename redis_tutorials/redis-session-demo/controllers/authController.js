
export const login = (req, res) => {

  // Request se email aur password lena
  const { email, password } = req.body;

  // Demo credentials check karna
  if (email !== "sonu@gmail.com" || password !== "123456") {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  // User information session mein store karna
  req.session.user = {
    userId: 101,
    name: "Sonu",
    email: email,
    role: "developer",
  };

  // Success response
  res.json({
    message: "Login successful",
    user: req.session.user,
  });
};



export const logout = (req, res) => {

  // Current session destroy karna
  req.session.destroy((error) => {

    // Agar session destroy karte waqt error aaye
    if (error) {
      return res.status(500).json({
        message: "Logout failed",
      });
    }

    // Browser ki session cookie clear karna
    res.clearCookie("connect.sid", {
      path: "/",
    });

    // Logout response
    res.json({
      message: "Logout successful",
    });
  });
};
