
const mongoose = require("mongoose");
const dns = require("node:dns");

// Use Google DNS
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

const MONGO_URI = "mongodb+srv://Aamir:6OnL5L4IBCaM9EK8@cluster0.qblbfbj.mongodb.net/todo-app?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err.message);
    });

const UserSchema = new mongoose.Schema({
    username: String,
    password: String
});

const TodoSchema = new mongoose.Schema({
    title: String,
    description: String,
    userId: mongoose.Schema.Types.ObjectId
});

const userModel = mongoose.model("users", UserSchema);
const todoModel = mongoose.model("todos", TodoSchema);

module.exports = {
    userModel,
    todoModel
};




