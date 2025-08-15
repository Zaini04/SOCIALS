import multer from "multer";
import path from 'path'

const postStorage = multer.diskStorage({
    destination:(req,file,cb)=>{
       cb(null,'uploads/posts/') 
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+ path.extname(file.originalname))
    }
})

const uploadPost = multer({storage: postStorage})

export default uploadPost