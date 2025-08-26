const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    const teamMembers = [
        {
            name: 'Ana García',
            role: 'CEO & Fundadora',
            image: '/images/team-1.jpg'
        },
        {
            name: 'Carlos Rodríguez',
            role: 'Director Técnico',
            image: '/images/team-2.jpg'
        },
        {
            name: 'Laura Martínez',
            role: 'Lead Developer',
            image: '/images/team-3.jpg'
        }
    ];

    res.render('about', {
        title: 'Nosotros | TechSolutions',
        activeRoute: 'about',
        teamMembers
    });
});

module.exports = router;