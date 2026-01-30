const User = require('../models/usermodel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  try {
    const { nombres, apellidos, dui, email, password } = req.body;

    console.log(req.body); // 👈 PARA VER QUÉ LLEGA

    if (!nombres || !apellidos || !dui || !email || !password) {
      return res.status(400).json({ message: 'Faltan datos' });
    }

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: 'Usuario ya existe' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      nombres,
      apellidos,
      dui,
      email,
      password: hashed
    });

    await user.save();

    res.json({ message: 'Usuario registrado correctamente' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Usuario no existe' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Contraseña incorrecta' });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, login };
