const { Pool } = require("pg");

const pool = new Pool({
    host: 'dpg-d7gu5ui8qa3s73cpria0-a.oregon-postgres.render.com',
    user: 'saltel_user',
    password: 'poi1uIZ4Tfsqv3eyRIMCcs3ga7fcyjBr',
    database: 'saltel',
    port: 5432,
    ssl: {
        rejectUnauthorized: false
    }
});

module.exports = pool;