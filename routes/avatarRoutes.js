const express = require('express');
const router = express.Router();
const avatarController = require('../controllers/avatarController');

// GET /api/avatars/random?size=200&seed=abc
router.get('/random', avatarController.getRandomAvatar);

// GET /api/avatars/:id?size=200  — аватар по id (используем req.params)
router.get('/:id', avatarController.getAvatarById);

// POST /api/avatars  — создаём кастомный аватар по параметрам из тела (req.body)
router.post('/', avatarController.createCustomAvatar);

module.exports = router;
