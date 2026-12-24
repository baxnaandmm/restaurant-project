const express = require("express");
const app = express();

const PORT = 3000;

// Navigation links
function navigation() {
    return `
        <nav>
            <a href="/">Home</a>
            <a href="/menu">Menu</a>
            <a href="/orders">Orders</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
        </nav>
    `;
}

// HTML template
function page(title, content) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <title>${title}</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                text-align: center;
            }

            header {
                background-color: #8B0000;
                color: white;
                padding: 25px;
            }

            nav {
                background-color: #333;
                padding: 15px;
            }

            nav a {
                color: white;
                text-decoration: none;
                margin: 15px;
                font-size: 18px;
            }

            nav a:hover {
                color: orange;
            }

            main {
                background-color: white;
                margin: 30px auto;
                padding: 30px;
                width: 80%;
                border-radius: 10px;
            }

            footer {
                background-color: #333;
                color: white;
                padding: 15px;
            }
        </style>
    </head>

    <body>
        <header>
            <h1>Delicious Restaurant</h1>
            <p>Fresh Food, Great Taste!</p>
        </header>

        ${navigation()}

        <main>
            ${content}
        </main>

        <footer>
            <p>Copyright 2026 Delicious Restaurant</p>
        </footer>
    </body>
    </html>
    `;
}

// 1. HOME PAGE
app.get("/", (req, res) => {
    res.send(page("Home Page", `
        <h2>Welcome to Delicious Restaurant</h2>
        <p>Welcome to our restaurant!</p>
        <p>We serve delicious and fresh meals every day.</p>
        <p>Enjoy the best food and excellent customer service.</p>
    `));
});

// 2. MENU PAGE
app.get("/menu", (req, res) => {
    res.send(page("Menu Page", `
        <h2>Our Menu</h2>
        <h3>Available Meals and Prices</h3>

        <p>Chicken Burger - $5</p>
        <p>Pizza - $8</p>
        <p>Spaghetti - $6</p>
        <p>Grilled Chicken - $10</p>
        <p>Rice and Meat - $7</p>
        <p>Fresh Juice - $3</p>
    `));
});

// 3. ORDERS PAGE
app.get("/orders", (req, res) => {
    res.send(page("Orders Page", `
        <h2>Restaurant Orders</h2>
        <p>Customers can place orders by visiting our restaurant.</p>
        <p>You can order your favorite meals from our menu.</p>
        <p>We provide fast and friendly service.</p>
        <h3>Order Process</h3>
        <p>1. Choose your meal.</p>
        <p>2. Place your order.</p>
        <p>3. Wait for your delicious food.</p>
    `));
});

// 4. ABOUT PAGE
app.get("/about", (req, res) => {
    res.send(page("About Page", `
        <h2>About Our Restaurant</h2>
        <p>Delicious Restaurant was established to provide
        high-quality food to our customers.</p>

        <p>Our restaurant offers fresh meals,
        friendly services, and a comfortable environment.</p>

        <h3>Our Mission</h3>
        <p>To provide delicious food and excellent service.</p>
    `));
});

// 5. CONTACT PAGE
app.get("/contact", (req, res) => {
    res.send(page("Contact Page", `
        <h2>Contact Us</h2>

        <p>Phone: +252 90 5331511</p>
        <p>Email: crixmandaahir110@gmail.com</p>
        <p>Location: Galdogob</p>

        <h3>We Are Happy to Hear From You!</h3>
        <p>Contact us for more information about our restaurant.</p>
    `));
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).send(page("404 Not Found", `
        <h2>404 - Page Not Found</h2>
        <p>The requested page does not exist.</p>
        <a href="/">Return to Home Page</a>
    `));
});

// Start server
app.listen(PORT, () => {
    console.log("Restaurant server running at http://localhost:3000");
});