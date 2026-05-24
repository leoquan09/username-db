const pool = require('./pool');

async function getAllUsernames() {
    const { rows } = await pool.query('SELECT * FROM usernames');
    return rows;
};

async function insertUsername() {
    await pool.query('INSERT INTO usernames (username) VALUE ($1)', [username]);
};

module.exports = {
    getAllUsernames,
    insertUsername
};