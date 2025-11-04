import User from "../schema/userSchema.js"

const isAdmin=async(req,res,next)=>{
    if(!req.user||!req.user.isAdmin){
       throw new Error('Access denied . Admin only',403)
    }
    next()
}

export default isAdmin