const mongoose = require('mongoose')
const postSchema = new mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: []
})

module.exports = mongoose.model("User", postSchema)