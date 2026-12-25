const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// db.connect((err)=>{
//     if(err){
//         console.log("data base connection failed ",err);
//         return;   
//     }
//     console.log("Database connected ");
    
// });
module.exports = db;