const mysql = require ("mysql2");
const database = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Kaushal@#12",
    database:"company",
    port:"3307"
});

database.connect((error) => {
if(error)
{
    console.log("database connection failed:",error)
}
else   
{
console.log("database connection sucessfully:")
}
});

module.exports = database;
