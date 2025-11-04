import User from "../schema/userSchema.js"
import { verifyToken } from "../utilis/jwt.js"


export const authenticate=async(req,res,next)=>{
    try{
        
        const token=req.cookies.accessToken
        console.log('created token',token)
        if(!token){
            console.error('Access token is missing',401)
        }
        const decoded=verifyToken(token,process.env.JWT_SECRET)
        if(!decoded){
        console.error("Invalid or expired refresh Token",403)
        } 
        const user=await User.findById(decoded.id)
        if(!user){
            console.error('user not found',404)
        }
        req.user=user
        next()
     }catch(err){
        next(err)
     }
}

