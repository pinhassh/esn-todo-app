require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

const PORT = process.env.PORT || 8080;

app.use(express.json());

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