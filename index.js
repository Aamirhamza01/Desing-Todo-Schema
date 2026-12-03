
const express = require("express");
const { authMiddleware } = require("./middleware");
const jwt = require("jsonwebtoken");
const {todoModel,userModel}=require("./models");
const app = express();
app.use(express.json());

// let CURRENT_USER_ID = 1;
// let CURRENT_TODO_ID = 1;

// const USERS = [];
// let TODOS = [];

// SIGNUP
app.post("/signup",async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // const existingUser = USERS.find(u => u.username === username);
    const existingUser=await userModel.findOne({
        username:username,
        password:password
    });

    if (existingUser) {
        return res.status(403).json({
            message: "User with this username already exists"
        });
        
    }

   const newUser=userModel.create({
    username:username,
    password:password
   })

    res.json({
        id: newUser._id
    });
});

// SIGNIN
app.post("/signin",async(req, res) => {
    const username = req.body.username;
    const password = req.body.password;

   const userExists= await userModel.findOne({
    username:username,
    password:password
   });

    if (!userExists) {
        return res.status(403).json({
            message: "Incorrect credentials"
        });
    }

    const token = jwt.sign({
        userId: userExists.id
    }, "secret123123");

    res.json({
        token
    });
});

// CREATE TODO
app.post("/todo", authMiddleware, (req, res) => {
    const userId = req.userId;
    const title = req.body.title;
    const description = req.body.description;

    const newTodo = {
        id: CURRENT_TODO_ID++,
        title,
        description,
        userId
    };

    TODOS.push(newTodo);

    res.json({
        message: "Todo Made",
        todo: newTodo
    });
});

// DELETE TODO
app.delete("/todo/:todoId", authMiddleware, (req, res) => {
    const userId = req.userId;
    const todoId = parseInt(req.params.todoId);

    const userTodo = TODOS.find(
        t => t.userId === userId && t.id === todoId
    );

    if (userTodo) {
        TODOS = TODOS.filter(t => t.id !== todoId);

        return res.json({
            message: "Deleted"
        });
    }

    res.status(404).json({
        message: "Either todo doesn't exist or it's not your todo"
    });
});

// GET ALL TODOS OF LOGGED-IN USER
app.get("/todos", authMiddleware, (req, res) => {
    const userId = req.userId;

    const userTodos = TODOS.filter(t => t.userId === userId);

    res.json({
        todos: userTodos
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
 