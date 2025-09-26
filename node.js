const express = require('express');


const app = express();
const PORT = 4000;

// Redis client setup

// M'MongoDB connection error:', err));


app.get('/', (req, res) => {
    res.send('Hello from Dockerized Express API! v-2:1');
});



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
