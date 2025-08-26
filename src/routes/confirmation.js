const express = require('express');
const router = express.Router();

// Route for the confirmation page
router.get('/', (req, res) => {
    res.render('confirmation', {
        title: 'Confirmación | TechSolutions',
        message: '¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.'
    });
});

module.exports = router;