import express from 'express';  // Express import
const app = express();

const PORT = 4000;

app.get('/', (req, res) => {
    res.send('Hello from Express!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
