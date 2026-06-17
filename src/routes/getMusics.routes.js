const express = require('express')
const getMusicsController = require('../controllers/getMusics.controller')
const authMiddleware = require('../middlewares/auth.middleware')

const router = express.Router()

router.get('/',authMiddleware.authUser,getMusicsController.getAllMusics)

router.get('/albums',authMiddleware.authUser,getMusicsController.getAllAlbums)

router.get('/albums/:albumId',authMiddleware.authUser,getMusicsController.getAlbumById)

module.exports = router