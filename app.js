const express = require('express');
const path = require('path');
const app = express();
const newRouter = require('./routes/new.js');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    console.log('usernames will be loggered here - wip');
});

app.use(newRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`listening on port ${PORT}`));