const mongoose = require("mongoose")

async function connectDB(){
    // await mongoose.connect("mongodb+srv://yt:dK50njn0Yz1n2YSd@yt-complete-backend.mbxroi8.mongodb.net/abir")
    await mongoose.connect("mongodb://yt:dK50njn0Yz1n2YSd@ac-tpcu7se-shard-00-00.mbxroi8.mongodb.net:27017,ac-tpcu7se-shard-00-01.mbxroi8.mongodb.net:27017,ac-tpcu7se-shard-00-02.mbxroi8.mongodb.net:27017/abir?ssl=true&replicaSet=atlas-nmrbz1-shard-0&authSource=admin&appName=yt-complete-backend")


    console.log("Connected to DB")
}

module.exports = connectDB