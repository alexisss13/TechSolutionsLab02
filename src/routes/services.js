const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    const services = [
        {
            title: 'Desarrollo Web',
            description: 'Sitios web responsivos y aplicaciones web modernas',
            image: '/images/web-dev.jpg'
        },
        {
            title: 'Desarrollo Móvil',
            description: 'Aplicaciones nativas para iOS y Android',
            image: '/images/mobile-dev.jpg'
        },
        {
            title: 'Cloud Solutions',
            description: 'Servicios en la nube y optimización',
            image: '/images/cloud.jpg'
        },
        {
            title: 'Consultoría IT',
            description: 'Asesoramiento estratégico digital',
            image: '/images/consulting.jpg'
        }
    ];

    res.render('services', {
        title: 'Servicios | TechSolutions',
        activeRoute: 'services',
        services
    });
});

module.exports = router;