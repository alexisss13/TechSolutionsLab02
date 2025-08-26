const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    const clients = [
        {
            name: 'TechCorp',
            project: 'Desarrollo de aplicación móvil corporativa',
            image: '/images/client-avatar1.jpeg',
            tech: ['Mobile', 'iOS', 'Android']
        },
        {
            name: 'InnovateSA',
            project: 'Transformación digital completa',
            image: '/images/client-avatar2.jpeg',
            tech: ['Web', 'Cloud', 'Mobile']
        },
        {
            name: 'DataSystems',
            project: 'Implementación de soluciones cloud',
            image: '/images/company3.jpeg',
            tech: ['Cloud', 'DevOps', 'Security']
        },
        {
            name: 'SmartRetail',
            project: 'Plataforma de e-commerce',
            image: '/images/company4.png',
            tech: ['Web', 'E-commerce', 'Payment']
        },
        {
            name: 'FinTech Plus',
            project: 'Desarrollo de software financiero',
            image: '/images/company5.png',
            tech: ['Fintech', 'Security', 'Cloud']
        }
    ];

    res.render('clientCatalog', {
        title: 'Clientes | TechSolutions',
        activeRoute: 'clientCatalog',
        clients
    });
});

module.exports = router;