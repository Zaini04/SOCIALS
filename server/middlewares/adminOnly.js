
export const adminOnly = async(req,res,next)=>{
    try {
        if(req.user.role !== 'admin'){
            return res.json({success:false ,message:"Access denied... Admin Only"})
        }
        next()
    } catch (error) {
        res.json({success:false,message: error.message})

    }
}