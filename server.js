//creating express server
const express= require('express');
const dotenv= require('dotenv');
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");

dotenv.config();
const {db}=require('./config/db.js');
const todoRoute = require('./routers/todos.js')
const authRouter = require('./routers/auth.js')

const app = express();


// body parser to put request on req.body
app.use(express.json());
app.use('/api/todos',todoRoute)
app.use('/api/auth',authRouter)


//routes and end point
app.get('/',(req,res, next)=>{
    res.send("welcome to dse backend API");
})


async function testConnection() {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    console.log("DB connected! Result:", rows);
  } catch (err) {
    console.error("DB connection error:", err);
  }
}

testConnection();


// app listening port
const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});
