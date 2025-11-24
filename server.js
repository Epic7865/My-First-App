const express = require("express");
const {tasks} = require("./tasks.js");

const server = express();
console.log(1)
server.get("/tasks", (req,res) => {
    
    res.json(tasks);
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});