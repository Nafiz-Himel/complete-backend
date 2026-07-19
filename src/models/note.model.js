const mongoose = require('mongoose')

const noteSchema = new mongoose.mongoose.Schema({
    title: String,
    description: String
})

const noteModel = mongoose.model('note',noteSchema)

module.exports = noteModel