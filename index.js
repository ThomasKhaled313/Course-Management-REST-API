const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const httpStatusText = require('./utils/httpStatusText');
const app = express();
const path = require('path');


app.use(cors());
app.use('/uploads', express.static(path.join(__dirname,'uploads')));

require('dotenv').config();
const url = process.env.MONGO_URL;

mongoose.connect(url)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));


app.use(express.json());

const coursesRouter = require('./routes/courses.routes');
const usersRouter = require('./routes/users.routes');


app.use('/api/courses', coursesRouter);
app.use('/api/users', usersRouter);
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    status: err.status || httpStatusText.ERROR,
    message: err.message,
    code: statusCode
  });
});


app.listen(process.env.PORT, () => {
  console.log(`Server started on port ${process.env.PORT}`);
});
