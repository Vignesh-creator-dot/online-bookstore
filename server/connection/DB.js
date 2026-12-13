
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({
    path: path.join(__dirname, '../.env')
});

const connectionWithDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("__ DB CONNECTED __");
    } catch (err) {
        console.log("MongoDB Connection Error:", err.message);
    }
};

module.exports = connectionWithDB;
