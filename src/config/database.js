const mongoose = require('mongoose');
require('dotenv').config();

async function ConnectDB(){
    await mongoose.connect(process.env.MONGODB_URI)
}

module.exports = ConnectDB;