require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const fs = require('fs');
const bcrypt = require('bcrypt');
const { getSecureUrl } = require('./bunny-helper');

const app = express();
const port = 3000;
const saltRounds = 10;

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using HTTPS in production
}));

// Hash the password for the placeholder user
const plainPassword = 'password';
const hashedPassword = bcrypt.hashSync(plainPassword, saltRounds);

const users = [
    { id: 1, email: 'user@example.com', password: hashedPassword }
];

// Load video data and categories
const videos = JSON.parse(fs.readFileSync('videos.json', 'utf8'));
const categories = [...new Set(videos.map(video => video.category))];

// Middleware to check if the user is authenticated
function isAuthenticated(req, res, next) {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');
}

// Routes
app.get('/', (req, res) => {
    res.render('index', { videos, categories, pageTitle: 'All Videos' });
});

app.get('/search', (req, res) => {
    const query = req.query.q ? req.query.q.toLowerCase() : '';
    const filteredVideos = videos.filter(video => video.title.toLowerCase().includes(query));
    res.render('index', { videos: filteredVideos, categories, pageTitle: `Search Results for "${req.query.q}"` });
});

app.get('/category/:name', (req, res) => {
    const categoryName = req.params.name;
    const filteredVideos = videos.filter(video => video.category === categoryName);
    res.render('index', { videos: filteredVideos, categories, pageTitle: `${categoryName} Videos` });
});

app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (user && bcrypt.compareSync(password, user.password)) {
        req.session.user = user;
        res.redirect('/');
    } else {
        res.render('login', { error: 'Invalid email or password' });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

app.get('/video/:id', isAuthenticated, (req, res) => {
    const videoId = parseInt(req.params.id, 10);
    const video = videos.find(v => v.id === videoId);
    if (video) {
        video.url = getSecureUrl(video.filePath);
        res.render('video', { video });
    } else {
        res.status(404).send('Video not found');
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
