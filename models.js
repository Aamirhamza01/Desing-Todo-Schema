const mongoose=require("mongoose");


const UserSchema=new mongoose.Schema({
    username:String,
    password:String
});

const TodoSchema=new mongoose.Schema({
    tittle:String,
    description:String,
    userId:mongoose.Types.ObjectId
})

const userModel=mongoose.Model("users",UserSchema);
const todoModel=mongoose.Model("todos",TodoSchema);

module.exports={
    userModel:userModel,
    todoModel:todoModel
}