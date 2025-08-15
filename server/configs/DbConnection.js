import mongoose from "mongoose";

const ConnectDb = async()=>{
    try {
        const connection = await mongoose.connect(process.env.DBURL,{
            useNewUrlParser:true,
            useUnifiedTopology: true,

        })
        console.log(`MpngoDb Connected at :${connection.connection.host}`)
    } catch (error) {
        console.log(`Error ${error.message}`)

    }
}

export default ConnectDb