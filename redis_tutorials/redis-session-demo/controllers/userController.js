export const getProfile =(req,res)=>{

   // Session se logged-in user ka data lena
   const user = req.session.user;

    // Logged-in user ka data return karna
    res.json({
        message:"Profile fetched successfully",
        user:user,
    });
}