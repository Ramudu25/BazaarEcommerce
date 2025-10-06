

const mysql = require("mysql2");


const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "admin@123",
  database: "ecommerce",
});
pool.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Database connected successfully!");
    connection.release();
  }
});
module.exports = pool.promise();
