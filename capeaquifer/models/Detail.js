import mongoose from "mongoose";

const detailSchema = new mongoose.Schema({
    name: {type: String, required:true},
    email: {type: String, required:true},
    message: {type: String, required:true},
    location: {type: String, required:true},
    createdAt: {type: String, required:true},
});

const Detail=mongoose.model('Detail', detailSchema);

export default Detail;