const mysql = require('mysql2');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Rachit@205',
    database: 'airbnb',
});
module.exports=pool.promise();