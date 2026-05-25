const db = require('../db/queries');

async function getUsernames(req, res) {
    const usernames = await db.getAllUsernames();
    console.log('Usernames:', usernames);
    console.log('test')
    res.send('Usernames: ' + usernames.map(user => user.usernames).join(', '));
};

async function renderHome(req, res) {
    const usernames = await db.getAllUsernames();
    console.log('Usernames:', usernames)
    res.render('home.ejs', { usernames: usernames });
};

module.exports = { getUsernames, renderHome };