const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// ✅ Turn test mode ON or OFF
const TEST_MODE = true; // change to false when submitting the checkpoint

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Custom middleware for working hours
function workingHours(req, res, next) {
    if (TEST_MODE) {
        // In test mode, always allow access
        console.log('🧪 Test mode active — bypassing working hours check.');
        return next();
    }

    const now = new Date();
    const day = now.getDay();  // 0 = Sunday, 6 = Saturday
    const hour = now.getHours();

    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next();
    } else {
        res.send('<h1>Sorry, the site is only available Monday to Friday from 9 to 17</h1>');
    }
}

app.use(workingHours);

// ✅ Routes
app.get('/', (req, res) => res.render('home'));
app.get('/services', (req, res) => res.render('services'));
app.get('/contact', (req, res) => res.render('contact'));

// ✅ Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

