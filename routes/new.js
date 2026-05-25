const { Router } = require('express');
const newRouter = Router();
const controller = require('../controllers/controller.js');

newRouter.get('/new', controller.createUsernameGet);

newRouter.post('/new', controller.createUsernamePost);

module.exports = newRouter;