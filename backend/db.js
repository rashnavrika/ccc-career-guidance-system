const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Root@123", // <-- Change this if your MySQL has a password
  database: "ccc_database",
});

connection.connect((err) => {
  if (err) {
    console.log("Database Connection Failed");
    console.log(err);
    return;
  }
  console.log("Connected to MySQL Database");
});

module.exports = connection;