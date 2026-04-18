const express = require("express");
const app = express();
const pool = require("./connection");

// middleware
app.use(express.json());

// test connection
pool.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
    } else {
        console.log("Connected to database");
    }
});

// get users
app.get('/get_users', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM users');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

// add user 

app.post('/add_user', async (req, res) => {
    try {
        const { names, age } = req.body;
        const result = await pool.query('INSERT INTO users (names, age) VALUES ($1, $2)', [names, age]);
        res.status(200).json({ message: "User added successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});












app.get('/check_tables', async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT table_name FROM information_schema.tables WHERE table_schema='public'"
        );
        res.json(result.rows);
    } catch (err) {
        res.json({ error: err.message });
    }
});

app.get('/create_users_table', async (req, res) => {
    try {
        const query = `
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                names VARCHAR(30) NOT NULL,
                age INT
            )
        `;

        await pool.query(query);

        res.status(200).json({ message: "Users table created successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

// server
app.listen(6000, () => {
    console.log("App started on port 6000");
});