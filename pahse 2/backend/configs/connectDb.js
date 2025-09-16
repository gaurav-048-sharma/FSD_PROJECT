const mongoose = require("mongoose")

module.exports.connectDb = async (req, res) => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log("Not Connected",error);

    }
}