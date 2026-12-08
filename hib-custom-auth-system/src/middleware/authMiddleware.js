import jwt from "jsonwebtoken"

export const authenticate = (req,res,next) =>{
    try {
        // Read access token from Authorization header
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startWith("Bearer ")){
            return res.status(401).json({
                message: "Access token required",
            });
        }

        const token = authHeader.split(" ")[1];

    // Verify JWT signature and expiration
    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET
    );

     // Attach authenticated user information to request
    req.user = {
      id: decoded.userId,
      email: decoded.email,
    };

    next();


    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired access token",
        });
    }
} 