const mongoose = require('mongoose');
const { Schema } = mongoose;

const jokeSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId },
    joke: { type: String, required: true }
});

module.exports = mongoose.model('Joke', jokeSchema);