import mongoose from 'mongoose';

const connectMongoDB = async () => {
    mongoose.connect('mongodb+srv://kannansundharraj08:Adtnp3WGFTUwkBBK@cluster0.zlrfh8m.mongodb.net/Next?retryWrites=true&w=majority&appName=Cluster0')
} 
export default connectMongoDB