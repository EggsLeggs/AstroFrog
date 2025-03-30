const mongoose = require('mongoose');

const UserProgress = mongoose.model(
  'UserProgress',
  new mongoose.Schema({
    user_id: String,
    nodes: Array,
    items: Array,
    friends: Array,
  }),
);

module.exports = UserProgress;
