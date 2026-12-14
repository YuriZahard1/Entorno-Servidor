const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "chris",
  database: "node-complete",
  password: "root1234",
  port: 3306,
  allowPublicKeyRetrieval: true,
}); 

module.exports = pool.promise();
