const jwt = require('jsonwebtoken')

async function authArtist(req, res, next) {    //a middle-ware for music and album controller
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: 'access denied'
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== 'artist') {
            return res.status(403).json({ message: "You don't have access to create music" })
        }

        req.user = decoded

        next()

    } catch (error) {
        console.log("JWT ERROR:", error.message)
        return res.status(401).json({
            message: "Invalid token"
        })
    }

}

async function authUser(req, res, next) {
    const token = req.cookies.token

    if (!token) {
        res.status(401).json({
            message: "user not authorized"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "user") {
            res.status(403).json("u dont have access")
        }

        next()



    } catch (error) {

        res.status(401).json({
            message: "you aren't authorized"
        })

    }
}

module.exports = { authArtist, authUser }