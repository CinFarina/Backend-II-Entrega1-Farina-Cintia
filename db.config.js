// db.config.js
const mongoose = require('mongoose');

const connectionString = 'mongodb://localhost:27017/tu_base_de_datos';

mongoose.connect(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Conexión a MongoDB exitosa'))
.catch(err => console.error('Error de conexión a MongoDB:', err));