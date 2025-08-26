const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('home', {
        title: 'Inicio | TechSolutions',
        activeRoute: 'home'
    });
});

module.exports = router;