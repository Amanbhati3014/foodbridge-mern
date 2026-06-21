require('dotenv').config();
const express  = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const User = require('./models/User');
const authRoutes = require('./routes/authRoutes');
const testRoutes = require('./routes/testRoute');
const donationRoutes = require('./routes/donationRoutes'); 
const adminRoutes = require('./routes/adminRoutes'); 

const app = express();
connectDB();


app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//using auth routes
app.use('/api', authRoutes);

//test route
app.use('/api', testRoutes);
//donation route
app.use('/api', donationRoutes);
//admin route
app.use('/api/admin', adminRoutes);



app.get('/', (req, res) => {
    res.send('Food Bridge!').status(200);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
