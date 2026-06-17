const express = require('express')
const musicController = require('../controllers/music.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const multer = require('multer')

const router = express.Router()

const storage = multer({storage:multer.memoryStorage()})

router.post('/music',authMiddleware.authArtist,storage.single('file') ,musicController.createMusic)


module.exports = router