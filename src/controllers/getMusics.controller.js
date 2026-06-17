const musicModel = require('../models/music.model')
const albumModel = require('../models/album.model')
require('../models/user.model')


async function getAllMusics(req,res) {
    const getMusics = await musicModel
    .find()
    .limit(2)
    .populate("artist","name email")

    res.status(200).json({
        message:"All musics available :",
        musics:getMusics
    })
}

async function getAllAlbums(req,res) {
    const getAlbums =await albumModel.find().populate("artist","name email")

    res.status(200).json({
        message:"All available albums : ",
        albums:getAlbums
    })
}

async function getAlbumById(req,res) {
    const id = req.params.albumId

    const album = await albumModel.findById(id).populate("artist" ,"name email")

   return res.status(200).json({
        message:"Album fetched successfully",
        album:album
    })
}

module.exports =  {getAllMusics,getAllAlbums,getAlbumById}