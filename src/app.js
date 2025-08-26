const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Importación de rutas
const homeRoute = require('./routes/home');
const aboutRoute = require('./routes/about');
const servicesRoute = require('./routes/services');
const clientCatalogRoute = require('./routes/clientCatalog');
const contactRoute = require('./routes/contact');
const confirmationRoute = require('./routes/confirmation');

// Configuración de rutas
app.use('/', homeRoute);
app.use('/about', aboutRoute);
app.use('/services', servicesRoute);
app.use('/clientCatalog', clientCatalogRoute);
app.use('/contact', contactRoute);
app.use('/confirmation', confirmationRoute);

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});