const avatarService = require('../services/avatarService');

// GET /api/avatars/random
exports.getRandomAvatar = (req, res) => {
  const size = parseInt(req.query.size, 10) || 200;
  const seed = req.query.seed; // может быть undefined

  const svg = avatarService.generateAvatar({
    size,
    seed,
  });

  res.setHeader('Content-Type', 'image/svg+xml');
  res.send(svg);
};

// GET /api/avatars/:id
// демонстрация работы с req.params и req.query
exports.getAvatarById = (req, res) => {
  const { id } = req.params;
  const size = parseInt(req.query.size, 10) || 200;

  const svg = avatarService.generateAvatar({
    size,
    seed: id, // чтобы один id всегда давал одинаковый аватар
  });

  res.setHeader('Content-Type', 'image/svg+xml');
  res.send(svg);
};

// POST /api/avatars
// ожидаем JSON: { "size": 250, "colors": ["#ff0000", "#00ff00"], "shapes": 5 }
exports.createCustomAvatar = (req, res) => {
  const { size, colors, shapes, seed } = req.body;

  const svg = avatarService.generateAvatar({
    size: parseInt(size, 10) || 200,
    colors,
    shapes,
    seed,
  });

  const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

  res.status(201).json({
    message: 'Custom avatar generated',
    svg,
    dataUrl,
  });
};
