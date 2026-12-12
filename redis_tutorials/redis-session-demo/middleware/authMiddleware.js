export const isAuthenticated =(req,res,next)=>{

    if(!req.session.user){
        return res.status(401).json({
            message:"please login first",
        });
    }
    // User authenticated hai, ab next function execute hoga
    next()
}

//req.session.user
//Ye check karta hai ki current session mein user information available hai ya nahi.