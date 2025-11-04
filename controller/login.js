import { userLoginServices, userResgisterServices } from "../service/userService.js";
import { generateAccessToken,generateRefreshToken } from "../utilis/jwt.js";

export const registerUser=async(req,res)=>{

    const data=req.body;
    await userResgisterServices(data);
    res.status(201).json({
        message:"User registered successfully"})
}

export const loginUser=async(req,res)=>{
    const {email,password}=req.body;
   
    const User = await userLoginServices(email,password);

    const accessToken=generateAccessToken(User);
    const refreshToken=generateRefreshToken(User);
    console.log("Access Token:", accessToken);
    console.log("Refresh Token:", refreshToken);

    res
    .cookie("accessToken",accessToken,{
        httpOnly:true,
        secure:false,
        maxAge:15*60*1000,

    })
    .cookie("refreshToken",refreshToken,{
        httpOnly:true,
        secure:false,
        maxAge:7*24*60*60*1000,
    })
    .status(200)
    .json({
        
        message:User.isAdmin
        ?'Admin Login successfully'
        :"User login successfully"
    });
};


