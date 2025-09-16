// app.js (versión corregida y optimizada)
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const initializePassport = require('./config/passport.config.js');
const sessionRouter = require('./src/routes/sessions.router.js'); // ✅ Aquí está la ruta corregida

// Conexión a la base de datos 
const connectionString = 'mongodb://localhost:27017/tu_base_de_datos';
mongoose.connect(connectionString)
  .then(() => console.log('Conexión a MongoDB exitosa'))
  .catch(err => console.error('Error de conexión a MongoDB:', err));

// Middlewares de Express y otros
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Integración de Passport
initializePassport(); 
app.use(passport.initialize()); 

// Usar el router de sesiones con su prefijo de ruta
app.use('/api/sessions', sessionRouter);

// ... otras rutas y el inicio del servidor
app.listen(8080, () => {
  console.log('Servidor en funcionamiento en el puerto 8080');
});