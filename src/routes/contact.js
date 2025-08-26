const express = require('express');
const router = express.Router();

// Render the contact page
router.get('/', (req, res) => {
    res.render('contact', {
        title: 'Contacto | TechSolutions',
        activeRoute: 'contact'
    });
});

// Handle form submission
router.post('/', (req, res) => {
    const { name, email, message } = req.body;
    
    // Aquí podrías agregar la lógica para manejar el formulario
    // Por ejemplo, enviar un email o guardar en base de datos
    
    // Redirigimos a la página de confirmación
    res.redirect('/confirmation');
});

module.exports = router;