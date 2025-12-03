// create connection to database
// const mysql =require('mysql2');
import mysql from 'mysql2';
// const dotenv = require('dotenv').config();

 export const db = mysql.createPool({
    host: process.env.DB_HOST||'localhost',
    user: process.env.DB_USER|| 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  }
  ).promise();
     