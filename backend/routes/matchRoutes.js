const express = require('express');
const router = express.Router();
const { getRandomMatch } = require('../controllers/matchController');


const auth = require('../middleware/auth'); 

router.get('/random', auth, getRandomMatch);

module.exports = router;