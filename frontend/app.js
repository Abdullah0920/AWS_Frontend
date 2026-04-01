const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

// Flask backend URL
const BACKEND_URL = 'http://localhost:5000/api';

app.get('/', async (req, res) => {
    try {
        const response = await axios.get(BACKEND_URL);
        res.send(`<h1>Frontend says hello!</h1><p>Backend response: ${JSON.stringify(response.data)}</p>`);
    } catch (error) {
        res.send(`<h1>Error contacting backend</h1><p>${error}</p>`);
    }
});

app.listen(PORT, () => console.log(`Express frontend running on port ${PORT}`));