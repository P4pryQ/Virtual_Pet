require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const path = require('path');
const jwt = require('jsonwebtoken'); 

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Połączono z MongoDB"))
    .catch(err => console.error("Błąd połączenia z MongoDB:", err));

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.redirect('/login');

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        res.clearCookie('token');
        res.redirect('/login');
    }
};

app.get('/', (req, res) => {
    if (req.cookies.token) return res.redirect('/dashboard');
    res.redirect('/login');
});

app.use('/', require('../src/routes/authRoutes'));

app.use('/dashboard', authMiddleware, require('../src/routes/petRoutes'));

app.use((req, res) => {
    res.status(404).send("Strona nie istnieje (404)");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Serwer działa na: http://localhost:${PORT}`);
});