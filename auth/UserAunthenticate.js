import jwt from "jsonwebtoken"

export const Auth = async(req,res,next)=>{
    try {
        const token = req.cookies.token
        if(!token)
            return res.json({message:"User is not authorized"})

        const decode = jwt.verify(token,process.env.SECRET_KEY)
        req.user = decode
        next()
        
    } catch (error) {
        console.log("Unauthorized user")
    }
}