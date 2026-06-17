const musicModel = require('../models/music.model')
const jwt = require('jsonwebtoken')
const { fileUpload } = require('../services/storage.service')

async function createMusic(req, res) {
        const { title } = req.body  //or title = req.body.title
        const file = req.file

        if (!file) {
            return res.status(400).json({
                message: "No file uploaded"
            })
        }

        const fileToUpload = await fileUpload(file.buffer)

        const music = await musicModel.create({
            title,
            uri: fileToUpload.url,
            artist: req.user.id
        })

        return res.status(201).json({
            message: "artist music uploaded",
            artist: {
                id: music._id,
                artist: music.artist,
                title: music.title,
                uri: music.uri
            }
        })

    } 

module.exports = { createMusic }