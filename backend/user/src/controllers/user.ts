//write all controllers 
import { publishToQueue } from "../config/rabbitmq";
import TryCatch from "../config/TryCatch"
import {redisClient} from "../index.js"
export const loginUser=TryCatch(async(req,res)=>{
    const {email}=req.body;
    //rate limit key
    const rateLimitKey=`otp:ratelimit:${email}`

    const rateLimit=await redisClient.get(rateLimitKey);
    if(rateLimit){
        res.status(429).json({
            message:"Too many req wait for some time"
        });
        return
    }

    //gen a otp of 6 digit
    const otp=Math.floor(100000+Math.random()*900000)

    //save otp in redis
    const otpKey=`otp:${email}`
    await redisClient.set(otpKey,otp,{
        EX:300,
    });

    await redisClient.set(rateLimitKey,"true",{
        EX:60,
    });

    const message={
        to:email,
        subject:"Your otp code",
        body:`Your otp is ${otp}. It is valid for 5 minutes`,
    }

    await publishToQueue("send-otp",message);
    res.status(200).json({
        message:"OTP send to your email"
    })
})