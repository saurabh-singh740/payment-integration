const mongoose = require('mongoose');

async function connecttodb() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("connected to db");
    } catch (error) {
        console.error("database not connected", error);
        process.exit(1);
    }
}

module.exports = connecttodb;
