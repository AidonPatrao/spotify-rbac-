const mongoose = require('mongoose')

const musicSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    uri: {
        type: String,
        required: true,
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user_datas',
        required: true
    }
}, { timestamps: true })

const musicModel = mongoose.model('musics', musicSchema)

module.exports = musicModel