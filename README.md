ССЫЛКА НА САЙТ
https://generation-avatar-1.onrender.com

# Генератор случайных аватаров (Express.js)

Учебное приложение на **Node.js + Express**, демонстрирующее:

- базовый Express-сервер;
- маршруты `GET` и `POST` (при желании можно добавить `DELETE/PUT`);
- работу с `req.params` и `req.query`;
- обработку тела запроса через `express.json()` и `express.urlencoded()`;
- собственный middleware (`middlewares/requestLogger.js`);
- раздачу статики через `express.static()` из папки `public/`;
- разделение логики по модулям (routes + controllers + services).

## Запуск

```bash
npm install
npm start
# или для разработки
npm run dev
```

Сервер запустится на `http://localhost:3000`.

Откройте в браузере `http://localhost:3000` — увидите страницу с генератором.

## API

### `GET /api/avatars/random?size=200&seed=abc`

Возвращает SVG-аватар (контент-тип `image/svg+xml`).

Параметры query:

- `size` — размер аватара в пикселях (по умолчанию 200).
- `seed` — произвольная строка. Если указать, аватар будет детерминированным.

### `GET /api/avatars/:id?size=200`

Использует `id` как seed, чтобы для одного и того же id аватар всегда был одинаковым.

Пример: `/api/avatars/42?size=250`.

### `POST /api/avatars`

JSON-тело запроса:

```json
{
  "size": 250,
  "seed": "user123",
  "colors": ["#0f172a", "#22c55e", "#e11d48"],
  "shapes": 8
}<img width="1440" height="900" alt="Снимок экрана 2025-12-09 в 11 08 19" src="https://github.com/user-attachments/assets/0dff7f9d-e798-46be-b89f-81e8f404480d" />
<img width="1440" height="900" alt="Снимок экрана 2025-12-09 в 11 08 27" src="https://github.com/user-attachments/assets/a3e0e0c9-f928-43ca-bc0e-4462ec53b5c9" />

```

Ответ:

```json
{
  "message": "Custom avatar generated",
  "svg": "<svg ...>",
  "dataUrl": "data:image/svg+xml;utf8,%3Csvg..."
}
```

`dataUrl` удобно использовать как `src` для `<img>`.

## Скриншоты
<img width="1440" height="900" alt="Снимок экрана 2025-12-09 в 11 08 19" src="https://github.com/user-attachments/assets/8359799b-db32-4368-a5d1-b324d0693c44" />
<img width="1440" height="900" alt="Снимок экрана 2025-12-09 в 11 08 27" src="https://github.com/user-attachments/assets/06039853-823e-4293-a2b3-e46d6190ea69" />
![Uploading Снимок экрана 2025-12-09 в 11.08.13.png…]()

Создайте папку `screenshots/` и добавьте туда скриншоты работы приложения.
