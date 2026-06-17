const express = require('express')

const app = express()
const cookies = require('cookie-parser')


const userRouter = require('./routes/user.routes')
const musicRouter = require('./routes/music.routes')
const albumRouter = require('./routes/album.routes')
const getMusicsRouter = require('./routes/getMusics.routes')

app.use(express.json())
app.use(cookies())



app.use('/api/auth', userRouter)
app.use('/api/auth', musicRouter)

app.use('/api/artist', albumRouter)
app.use('/api/musics',getMusicsRouter)

module.exports = app