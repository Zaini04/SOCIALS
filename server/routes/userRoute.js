import express, { Router } from 'express'
import upload from '../middlewares/multer.js'
import { commentPost, createPost, getAllComments, getAllPosts, likePost, userLogin, UserRegister } from '../controllers/userController.js'
import formParser from '../middlewares/formParser.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import uploadPost from '../middlewares/postImagesMulter.js'

const userRouter = express.Router()
userRouter.post('/register',upload.single('profilePicture'),UserRegister)
userRouter.post('/login',formParser,userLogin)
userRouter.post('/upload-posts',authMiddleware,uploadPost.single('postImage'),createPost)
userRouter.get('/show-posts',authMiddleware,getAllPosts)
userRouter.post('/:postId/like',authMiddleware,likePost)
userRouter.post('/:postId/comment',authMiddleware,commentPost)
userRouter.get('/:postId/comments',authMiddleware,getAllComments)

export default userRouter