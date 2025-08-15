import bcrypt from "bcrypt";
import User from "../models/users.js";
import jwt from "jsonwebtoken";
import Post from "../models/posts.js";
export const UserRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }
    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
     return res.json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    let profilePicture = req.file
      && `uploads/${req.file.filename}`

    const newUser = new User({
      name: name,
      email: email,
      password: hashedPassword,
      profilePicture: profilePicture,
      role: "user",
    });
    await newUser.save();

    // const token = jwt.sign({id:newUser._id,role:newUser.role},process.env.JWT_SECRET,{expiresIn:"7d"})

    res.json({
      success: true,
      message: "User Register Successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        profilePicture: newUser.profilePicture,
        role: newUser.role,
      },
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role:user.role,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content && !req.file) {
      return res.json({
        success: false,
        message: "Please Write somthing to post or upload an image",
      });
    }
    const newPost = new Post({
      author: req.user.id,
      content,
      postImage: req.file ? `/uploads/posts/${req.file.filename}` : null,
    });
    await newPost.save();
    res.json({ success: true, message: "Post created successfully", newPost });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "name email profilePicture");
    
    res.json({ success: true, count: posts.length, data: posts });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const likePost = async(req,res)=>{
  try {
    const {postId} = req.params
    const userId = req.user.id

    const post = await Post.findById(postId)

    if(!post){
      return res.json({success:false,message:"post not found"})
    }

    if(!post.likes.includes(userId)){
       post.likes.push(userId)
       await post.save()
           res.json({success:true,message:"liked",likes:post.likes.length})

    }else{
      post.likes.pull(userId)
      await post.save()
          res.json({success:true,likes:post.likes.length})

    }


  } catch (error) {
        res.json({ success: false, message: error.message });

  }
}


export const commentPost = async(req,res)=>{
  try {

    const {postId} = req.params
    const {comment} = req.body
    const userId = req.user.id
    const post  = await Post.findById(postId).populate("author", "name profilePicture").populate("comments.user", "name profilePicture")
      if(!post){
      return res.json({success:false,message:"post not found"})
    }

    post.comments.push({user:userId,text:comment})
    await post.save()
          res.json({success:true,message:"commented",comments:post.comments.length})



    
  } catch (error) {
            res.json({ success: false, message: error.message });

  }
}
export const getAllComments = async (req,res)=>{
  try {
        const {postId} = req.params
        // const userId = req.user.id

        const post = await Post.findById(postId).populate("comments.user","name profilePicture")
            if (!post) {
      return res.json({ success: false, message: "Post not found" });
    }
        
        if(post.comments.length === 0){
      return res.json({success:false,message: "No comments yet"})
    }
        res.json({success:true,comments:post.comments})



  } catch (error) {
                res.json({ success: false, message: error.message });

  }
}