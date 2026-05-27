require('dotenv').config();
const express = require('express');

const app = express();

const PORT = process.env.PORT || 8080;

const router = require('./routes/tasks');

app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.static('public'));

app.use('/', router);

app.get('/alive', async (req, res) => {
    try {
        res.send("I'M alive");
    } catch (error) {
        res.status(500).send("Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`very good!!!, server is running on http://localhost:${PORT}`);
});