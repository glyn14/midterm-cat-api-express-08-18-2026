require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;
const CAT_API_URL = process.env.CAT_API_URL || 'https://cataas.com';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/cat', (req, res) => {
    const catUrl = `${CAT_API_URL}/cat?time=${Date.now()}`;

    res.json({
        image: catUrl
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});