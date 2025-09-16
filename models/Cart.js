// models/Cart.js
const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  // Puedes dejarlo vacío por ahora o agregar campos para futuras entregas
  products: {
    type: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'products' },
        quantity: { type: Number, default: 1 }
      }
    ],
    default: []
  }
});

const Cart = mongoose.model('Cart', cartSchema);
module.exports = Cart;