
const express = require("express");
const app = express();
const database = require('./database');

app.use(express.json());


//  GET API (Fetch Data)
app.get("/employee", (req, res) => {
    const sql = "SELECT * FROM employees";

    database.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                error: "Database error",
                details: err
            });
        }

        res.status(200).json({
            message: "Data fetch successfully",
            data: result
        });
    });
});


//  POST API (Insert Data)
app.post("/employee", (req, res) => {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).json({
            error: "Name and Age are required"
        });
    }

    const sql = "INSERT INTO employees (name, age) VALUES (?, ?)";

    database.query(sql, [name, age], (err, result) => {
        if (err) {
            return res.status(500).json({
                error: "Database error",
                details: err
            });
        }

        res.status(201).json({
            message: "Data inserted successfully",
            id: result.insertId
        });
    });
});

app.listen(3000, () => {
    console.log("server is running ....");
});


