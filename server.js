
const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));

// Open contact form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Receive POST request
app.post('/submit', (req, res) => {

    const {
        firstName,
        lastName,
        streetAddress,
        city,
        postcode,
        telephone,
        mobile,
        email
    } = req.body;

    const escapeHTML = (value) =>
        String(value || '').replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);

    res.send(`
    <html>
    <head>
        <title>Success</title>
        <style>
            body {
                font-family: Arial;
                background: #f2f2f2;
                padding: 30px;
            }

            .container {
                background: white;
                max-width: 550px;
                margin: auto;
                padding: 25px;
                border-radius: 10px;
            }

            h1 { color: green; }

            p {
                padding: 8px;
                border-bottom: 1px solid #ddd;
            }
        </style>
    </head>

    <body>
        <div class="container">

            <h1>Success!</h1>

            <h2>Your contact details have been submitted successfully!</h2>

            <h3>Submitted Information:</h3>

            <p><b>First Name:</b> ${escapeHTML(firstName)}</p>
            <p><b>Last Name:</b> ${escapeHTML(lastName)}</p>
            <p><b>Street Address:</b> ${escapeHTML(streetAddress)}</p>
            <p><b>Town/City:</b> ${escapeHTML(city)}</p>
            <p><b>Postcode:</b> ${escapeHTML(postcode)}</p>
            <p><b>Telephone:</b> ${escapeHTML(telephone)}</p>
            <p><b>Mobile:</b> ${escapeHTML(mobile)}</p>
            <p><b>Email:</b> ${escapeHTML(email)}</p>

            <a href="/">Back to Contact Form</a>

        </div>
    </body>
    </html>
    `);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
