// /src/routes/sessions.router.js
const { Router } = require('express');
// Corregido: Sube dos niveles (../../) para llegar a la raíz del proyecto
const User = require('../../models/User');  
// Corregido: Sube dos niveles (../../) para llegar a la raíz del proyecto
const Cart = require('../../models/Cart');  
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const passport = require('passport');

const router = Router();

// ... (El resto de tu código de router permanece igual)

router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;
    const newCart = await Cart.create({});
    const newUser = await User.create({
      first_name,
      last_name,
      email,
      age,
      password,
      cart: newCart._id,
      role: 'user',
    });
    res.status(201).send({ status: 'success', message: 'Usuario registrado con éxito', user: newUser });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).send({ status: 'error', message: 'El correo electrónico ya está registrado.' });
    }
    res.status(500).send({ status: 'error', message: 'Error al registrar el usuario' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).send({ status: 'error', message: 'Credenciales inválidas' });
    }
    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).send({ status: 'error', message: 'Credenciales inválidas' });
    }
    const token = jwt.sign({ user: user.toObject({ getters: true }) }, 'CoderhouseSecret', { expiresIn: '1h' });
    res.cookie('jwtCookie', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' }).send({ status: 'success', message: 'Inicio de sesión exitoso' });
  } catch (error) {
    res.status(500).send({ status: 'error', message: 'Error en el inicio de sesión' });
  }
});

router.get('/current', passport.authenticate('jwt', { session: false }), (req, res) => {
  res.send({ user: req.user });
});

module.exports = router;