const express = require('express');
const router = express.Router();
const auth = require('../controllers/authcontroller');

router.post('/login', auth.login);
router.post('/register', auth.register);

console.log("Router exportado:", typeof router);
module.exports = router;
