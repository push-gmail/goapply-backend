require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const dashboardRoutes = require('./routes/dashboard');
const documentRoutes = require('./routes/documents');
const searchRoutes = require('./routes/search');
const contactRoutes = require('./routes/contact');
const paymentRoutes = require('./routes/payments');
const staticRoutes = require('./routes/static');
const apiLimiter = require('./middlewares/rateLimiter');
const adminRoutes = require('./routes/admin');

// ...import other route files

const { errorHandler } = require('./middlewares/errorHandler');

const app = express();
connectDB();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));



// static uploads (dev)
app.use('/uploads', express.static('uploads'));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/static', staticRoutes);
app.use('/api', apiLimiter);
app.use('/api/admin', adminRoutes);

// ...other routes

// error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
