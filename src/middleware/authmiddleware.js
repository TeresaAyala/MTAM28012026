const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  // Obtenemos el header
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Acceso denegado o formato incorrecto' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verificamos el token limpio
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Opcional: guardas los datos del usuario en la request
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido' });
  }
};

module.exports = auth;

