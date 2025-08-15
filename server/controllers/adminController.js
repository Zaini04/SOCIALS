import User from "../models/users.js"
import Post from "../models/posts.js";


export const totalUsers =  async(req,res)=>{
    try {
        const users = await User.countDocuments({role:'user'})
        res.json({success:true,totalUsers: users})
    } catch (error) {
        res.json({success:false,message: error.message})
        
    }
}

export const totalPosts =  async(req,res)=>{
    try {
        const posts = await Post.countDocuments()
        res.json({success:true,totalPosts: posts})
    } catch (error) {
        res.json({success:false,message: error.message})
        
    }
}
