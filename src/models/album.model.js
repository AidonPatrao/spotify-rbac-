const mongoose = require('mongoose')

const albumSchema = new mongoose.Schema({
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"user_datas",
        required: true
    },
    title: {
        type: String,
        required: true
    },

    musics: [{
        type: mongoose.Schema.Types.ObjectId,
        ref:"musics",
    }]
}
)

const albumModel = mongoose.model("albums",albumSchema)

module.exports = albumModel