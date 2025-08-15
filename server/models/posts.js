import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' ,
        required: true
     },
    content: {
        type:String,
        
     },
    postImage: {
        type: String, // URL or filename of the image
    },
    likes:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }],
    comments:[{
        user:{type: mongoose.Schema.Types.ObjectId,
        ref: 'User' ,},
        text:String,
        createdAt:{type: Date , default:Date.now }
    }],
},{timestamps:true})

const Post = mongoose.model('Post',postSchema)

export default Post