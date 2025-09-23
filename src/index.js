import express from 'express';
import cors from 'cors';
import pino from 'pino-http';
import 'dotenv/config';
import path from 'node:path';

const app = express();

app.use(express.json());
app.use(cors()); // Дозволяє запити з будь-яких джерел


const PORT = process.env.PORT ?? 3000;
app.use(
  pino({
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
        messageFormat: '{req.method} {req.url} {res.statusCode} - {responseTime}ms',
        hideObject: true,
      },
    },
  }),
);

//app.use(express.urlencoded({ extended: true }));

// Логер усіх запитів
app.use((req, res, next) => {
  console.log(`   TIME: ${new Date().toLocaleString()}`);
  console.log(`   Method: ${req.method}`);
  console.log(`   URL:    ${req.originalUrl}`);
  //if (Object.keys(req.query).length) {
  //  console.log(`   Query:  ${JSON.stringify(req.query)}`);
  //}
  //if (Object.keys(req.params).length) {
  //  console.log(`   Params: ${JSON.stringify(req.params)}`);
  //}
  //if (req.body && Object.keys(req.body).length) {
  //  console.log(`   Body:   ${JSON.stringify(req.body)}`);
  //}
  //console.log("─────────────────────────────");
  next();
});

// Перший маршрут
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Hello world!' });
});

app.get('/test', (req, res) => {
  res.status(200).json({ message: 'Hello test!' });
});

// Список усіх користувачів
app.post('/users', (req, res) => {
  console.log(req.body); // тепер тіло доступне як JS-об’єкт
  res.status(201).json({ message: 'User created' });
});

// Конкретний користувач за id
app.get('/users/:userId', (req, res) => {
  const userId = Number(req.params.userId);
  //string=null
  res.status(200).json({ id: userId, name: 'Jacob' });
});

// Маршрут для тестування middleware помилки
app.get('/test-error', (req, res) => {
  // Штучна помилка для прикладу
  throw new Error('Something went wrong');
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Middleware для обробки помилок
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    message: 'Internal Server Error',
    error: err.message,
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

console.log(path.join("src", "use", "back"));
