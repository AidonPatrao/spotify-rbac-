const mongoose = require('../models/album.model')
const jwt = require('jsonwebtoken')


async function createAlbum(req, res) {
   

        const {title,musics} = req.body

        const album = await mongoose.create({
            artist : req.user.id,
            title,
            musics :musics
        })

        res.status(201).json({
            message:"album successfully created",
            id:album._id,
            artist:album.artist,
            title:album.title,
            musics:album.musics
        })
}

module.exports = {createAlbum}