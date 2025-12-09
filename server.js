const express = require('express');
const path = require('path');

const avatarRoutes = require('./routes/avatarRoutes');
const requestLogger = require('./middlewares/requestLogger');

const app = express();
const PORT = process.env.PORT || 3000;

// Собственный middleware (логгер запросов)
app.use(requestLogger);

// Парсинг тела запроса (JSON и формы)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Раздача статических файлов
app.use(express.static(path.join(__dirname, 'public')));

// Простейший health-check
app.get('/api', (req, res) => {
  res.json({ status: 'ok', message: 'Random Avatar API is running' });
});

// Маршруты для аватаров
app.use('/api/avatars', avatarRoutes);

// Обработка 404 для API
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
