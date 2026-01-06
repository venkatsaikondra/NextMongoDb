import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    name:{type:String},
    email:{type:String, required:true}
})
const user=mongoose.model.users ||mongoose.model("users",userSchema)
export default user