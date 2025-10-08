const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/mainController');


router.use((req, res, next) => {
  if (req.path === '/login') return next();
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ message: 'Unauthorized' });
  if (h.split(' ')[1] === 'dummy-jwt-token') return next();
  return res.status(403).json({ message: 'Invalid token' });
});


router.post('/login', ctrl.loginUser);
router.get('/buses', ctrl.getBuses);
router.get('/wallet/:userId', ctrl.getWallet);
router.post('/book', ctrl.bookBus);
router.get('/bookings/:userId', ctrl.getBookings);

module.exports = router;