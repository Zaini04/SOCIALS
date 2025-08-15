import jwt from 'jsonwebtoken'


export const authMiddleware = async(req,res,next)=>{
    try {
        const token = req.headers.authorization?.split(" ")[1]
        if(!token){
            res.json({success:false,message:"Token not provided"})
        }
        jwt.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
            if(err){
                res.json({success:false,message:"Invalid token"})

            }
            req.user = decoded
            next()
        })
    } catch (error) {
        res.json({success:false,message: error.message})
        
    }
}