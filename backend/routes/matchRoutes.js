const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.js'); 
const { getRandomMatch } = require('../controllers/matchController.js');


router.get('/random', auth, getRandomMatch);

router.get('/test', (req, res) => {
    res.json({ message: "Match Routes are finally connected!" });
});

module.exports = router;