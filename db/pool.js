const { Pool } = require('pg');

module.exports = new Pool({
    host: 'localhost',
    user: 'leo',
    database: 'top_users',
    password: '09272011',
    port: 5432
});