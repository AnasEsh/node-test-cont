const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`<html>
        <body>
            <h1>Hello World</h1>
            <p>This is a test page</p>
            </body>
    </html>`);
});

app.get('/health', (req, res) => {
    res.send('OK');
});
app.listen(3007, () => {
    console.log('Server is running on port 3007');
});