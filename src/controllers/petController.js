const Pet = require('../models/Pet');

exports.getDashboard = async (req, res) => {
    try {
        let pet = await Pet.findOne({ owner: req.user.id });
        res.render('dashboard', { pet });
    } catch (err) {
        res.status(500).send("Błąd serwera");
    }
};

exports.updateStats = async (req, res) => {
    try {
        let pet = await Pet.findOne({ owner: req.user.id });
        if (!pet) return res.status(404).json({ error: "Nie znaleziono zwierzaka" });

        const { action } = req.body; 

        if (action === 'tick') {
            pet.hunger = Math.min(100, pet.hunger + 1);
            pet.energy = Math.max(0, pet.energy - 1);
            pet.happiness = Math.max(0, pet.happiness - 1);
        } else if (action === 'feed') {
            pet.hunger = Math.max(0, pet.hunger - 10);
        } else if (action === 'play') {
            pet.happiness = Math.min(100, pet.happiness + 10);
            pet.energy = Math.max(0, pet.energy - 5);
        } else if (action === 'sleep') {
            pet.energy = Math.min(100, pet.energy + 20);
            pet.hunger = Math.min(100, pet.hunger + 5);
        }

        await pet.save();
        res.json(pet);
    } catch (err) {
        res.status(500).json({ error: "Błąd serwera" });
    }
};

exports.createPet = async (req, res) => {
    const { name } = req.body;
    const newPet = new Pet({ owner: req.user.id, name });
    await newPet.save();
    res.redirect('/dashboard');
};