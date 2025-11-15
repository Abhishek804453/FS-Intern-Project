const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Store = sequelize.define('Store', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(60), allowNull: false },
  email: { type: DataTypes.STRING(255) },
  address: { type: DataTypes.STRING(400) },
  owner_id: { type: DataTypes.UUID }
}, {
  tableName: 'stores',
  timestamps: false
});

Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

module.exports = Store;
