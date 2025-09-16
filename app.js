const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const initializePassport = require('./config/passport.config.js');
const sessionRouter = require('./src/routes/sessions.router.js');

const connectionString = 'mongodb://localhost:27017/tu_base_de_datos';
mongoose.connect(connectionString)
  .then(() => console.log('Conexión a MongoDB exitosa'))
  .catch(err => console.error('Error de conexión a MongoDB:', err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

initializePassport(); 
app.use(passport.initialize()); 

app.use('/api/sessions', sessionRouter);

app.listen(8080, () => {
  console.log('Servidor en funcionamiento en el puerto 8080');
});