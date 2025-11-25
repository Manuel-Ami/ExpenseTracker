const express = require('express');
const morgan = require('morgan');
const logger = require('./utils/logger');
const userAuthRouter = require('./routes/userAuthRouter');
const expenseRouter = require('./routes/expenseRoute');
const categoryRouter = require('./routes/categoryRoute');
const errorHandler = require('./utils/errorHandler');
const summaryRouter = require('./routes/summaryRoute');




const app = express();
app.use(express.json());
app.use(morgan('combined', { stream: logger.stream }));

app.use('/api/v1/userAuth', userAuthRouter)
app.use('/api/v1/expense', expenseRouter)
app.use('/api/v1/category', categoryRouter)
app.use('/api/v1/summary', summaryRouter);


app.use(errorHandler); 

module.exports = app;

