require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const storeRoutes = require('./routes/storeRoutes');
const ratingRoutes = require('./routes/ratingRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

db.authenticate()
  .then(()=> console.log('DB connected'))
  .catch(err => console.error('DB error', err));

// sync models
const sequelize = require('./config/db');
const User = require('./models/User');
const Store = require('./models/Store');
const Rating = require('./models/Rating');

async function syncAll(){
  await sequelize.sync(); // careful in prod
  console.log('Models synced');
}
syncAll();

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/stores', storeRoutes);
app.use('/ratings', ratingRoutes);

app.get('/', (req,res)=> res.json({ ok: true, message: 'FS Intern API' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
