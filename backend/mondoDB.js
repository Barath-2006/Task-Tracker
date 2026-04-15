const mongoose = require('mongoose');

const mongo = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/taskdb');
    console.log("MongoDB Connected");
  } catch (err) {
    console.log(err);
  }
};

module.exports = mongo;