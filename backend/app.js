const express = require('express');

const AppError = require('./utils/appError');
const globalErrorHandler = require('./controllers/errorController');
const userRouter = require('./routes/userRoutes');
const morgan = require('morgan');
const cors = require('cors');

const app = express();

//MIDDLEWARE;

app.use(morgan('dev'));

// Body parser → this gives you req.body
app.use(express.json());

//  Enable CORS for  frontend

app.use(
  cors({
    origin: 'http://localhost:4200', // your Angular app
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

//ROUTES;

app.use('/api/v1/users', userRouter);

app.all('*', (req, res, next) => {
  next(new AppError(`cant find ${req.originalUrl} on this server`, 404));
});

app.use(globalErrorHandler);

module.exports = app;
