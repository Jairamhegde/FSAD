const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend.html'));
});

function formatResponse(method, name, branch, semester) {
    return `
        <div style="font-family: Arial; padding: 20px;">
            <h2>Student Information (${method})</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Branch:</b> <u>${branch}</u></p>
            <p><b>Semester:</b> ${semester}</p>
            <a href="/">Go Back</a>
        </div>
    `;
}


app.get('/submit-get', (req, res) => {
    const { name, branch, semester } = req.query;
    res.send(formatResponse('GET', name, branch, semester));
});

app.post('/submit-post', (req, res) => {
    const { name, branch, semester } = req.body;
    res.send(formatResponse('POST', name, branch, semester));
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});