const express = require('express');
const path = require('path');
const app = express();
const newRouter = require('./routes/new.js');
const homeRouter = require('./routes/home.js');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use(newRouter);
app.use(homeRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`listening on port ${PORT}`));