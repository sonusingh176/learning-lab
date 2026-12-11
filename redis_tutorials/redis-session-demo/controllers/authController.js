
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
