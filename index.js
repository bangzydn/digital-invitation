const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/user.routes.js');
const roleRoutes = require('./routes/role.route.js');
const eventCategoryRoutes = require('./routes/eventcategory.route.js');
const eventRoutes = require('./routes/event.route.js');
const templateRoutes = require('./routes/template.route.js');
const guestTypeRoutes = require('./routes/guest-type.route.js');
const guestRoutes = require('./routes/guest.route.js');

const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors());
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('MongoDB connection error:', err);
});

app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/event-categories', eventCategoryRoutes);
app.use('/events', eventRoutes);
app.use('/templates', templateRoutes);
app.use('/guest-types', guestTypeRoutes);
app.use('/guests', guestRoutes);

app.listen(process.env.PORT, () => {
    console.log('Server is running on port 3000');
});







  