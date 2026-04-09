const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.getRegister = (req, res) => res.render('register');
exports.getLogin = (req, res) => res.render('login');

exports.postRegister = async (req, res) => {
    const { name, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, password: hashedPassword });
        await newUser.save();
        res.redirect('/login');
    } catch (err) {
        console.error("Błąd rejestracji:", err.message);
        res.status(400).send("Błąd: Nazwa użytkownika zajęta lub błąd bazy.");
    }
};

exports.postLogin = async (req, res) => {
    const { name, password } = req.body;
    
    console.log(`--- Próba logowania dla: ${name} ---`);

    try {
        const user = await User.findOne({ name: name });
        
        if (!user) {
            console.log("Nie znaleziono użytkownika o takiej nazwie.");
            return res.status(401).send("Błędna nazwa użytkownika lub hasło.");
        }

        const isMatch = await bcrypt.compare(password, user.password);
        
        if (isMatch) {
            console.log("Hasło poprawne. Generuję token.");
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.cookie('token', token, { httpOnly: true });
            return res.redirect('/dashboard');
        } else {
            console.log("Hasło nie zgadza się.");
            return res.status(401).send("Błędna nazwa użytkownika lub hasło.");
        }

    } catch (err) {
        console.error("Błąd serwera przy logowaniu:", err);
        res.status(500).send("Błąd serwera.");
    }
};

exports.logout = (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
};