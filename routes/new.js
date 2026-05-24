const { Router, application } = require('express');
const newRouter = Router();
const path = require('path');

newRouter.get('/new', (req, res) => {
    res.render('new.ejs');
});

newRouter.post('/new', (req, res) => {
    console.log('username to be saved:', req.body.name);
    res.redirect('/');
});

module.exports = newRouter;