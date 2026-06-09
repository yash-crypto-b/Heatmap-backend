import mongoose from 'mongoose';

const connectDB  = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('The database is connected')

    }catch(err){
        console.error(`Error connecting to the server : ${err}`);


    }
}
export default connectDB;

