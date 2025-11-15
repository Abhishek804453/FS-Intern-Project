require('dotenv').config();
const sequelize = require('./src/config/db');
const User = require('./src/models/User');
const Store = require('./src/models/Store');
const Rating = require('./src/models/Rating');
const { hashPassword } = require('./src/utils/password');

async function seed(){
  await sequelize.sync({ force: true });
  console.log('DB synced (force true)');
  // create users
  const adminPass = await hashPassword('Admin@123');
  const ownerPass = await hashPassword('Owner@123');
  const userPass = await hashPassword('User@123');
  const admin = await User.create({ name: 'Administrator Account NameHere', email: 'admin@example.com', password: adminPass, address: 'Admin Address', role: 'ADMIN' });
  const owner = await User.create({ name: 'Store Owner Long Name Here 12345', email: 'owner@example.com', password: ownerPass, address: 'Owner Address', role: 'OWNER' });
  const normal = await User.create({ name: 'Normal User Fullname Long 12345', email: 'user@example.com', password: userPass, address: 'User Address', role: 'NORMAL' });
  // create stores
  const s1 = await Store.create({ name: 'Alpha Store', email: 'alpha@shop.com', address: '123 Alpha Road', owner_id: owner.id });
  const s2 = await Store.create({ name: 'Beta Store', email: 'beta@shop.com', address: '456 Beta Street', owner_id: owner.id });
  // create ratings
  await Rating.create({ user_id: normal.id, store_id: s1.id, rating: 4 });
  await Rating.create({ user_id: normal.id, store_id: s2.id, rating: 5 });
  console.log('Seed data created. Admin: admin@example.com / Admin@123, Owner: owner@example.com / Owner@123, User: user@example.com / User@123');
  process.exit(0);
}

seed().catch(e=>{ console.error(e); process.exit(1); });
