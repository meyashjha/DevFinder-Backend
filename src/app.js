const express = require('express');
const ConnectDB = require('./config/database');
const cookieParser = require('cookie-parser')
const cors = require('cors');
const http = require('http');
const initializeSocket = require('./utils/socket');


const app = express();

// Get allowed origins from environment variable
const allowedOrigins = process.env.FRONTEND_URL 
  ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
  : ['http://localhost:5173'];

app.use(cors({
  origin: allowedOrigins, 
  credentials: true 
}));



app.use(express.json());
app.use(cookieParser());

const requestsRouter= require('./routes/requests');
const profileRouter = require('./routes/profile');
const authRouter = require('./routes/authorisation');
const userRouter = require('./routes/user');

app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', requestsRouter);
app.use('/', userRouter);
app.use('/', require('./routes/chat'));

const server = http.createServer(app);
initializeSocket(server);

const PORT = process.env.PORT || 3000;

ConnectDB()
  .then(() => {
    console.log("Database connected successfully");

    server.listen(PORT, () => {
      console.log(`App is listening at port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });
