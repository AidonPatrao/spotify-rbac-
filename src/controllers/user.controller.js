const mongoose = require('../models/user.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')


async function regUser(req, res) {

    const { name, email, password, role } = req.body

    const ifDataExists = await mongoose.findOne(
        {
            $or: [{ name },
            { email }
            ]
        }
    )

    if (ifDataExists) {
        res.status(409).json({
            message: 'duplicate name/email can\'t be used '
        })
    }

    const hash = await bcrypt.hash(`${password}`, 10);

    const user = await mongoose.create({
        name,
        email,
        password: hash,
        role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)


    res.status(201).json({
        message: 'Registration successful',
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    })
}

async function login(req, res) {

    const { name, email, password } = req.body

    const user = await mongoose.findOne({
        $or: [{ name },
        { email }]
    })

    if (!user) {
        res.status(401).json({
            message: "No accounts found, pls Sign-Up"
        })
    }

    const isPassValid = await bcrypt.compare(password, user.password)

    if (!isPassValid) {
        res.status(401).json({
            message: "Incorrect password"
        })
    }

    const token =  jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "login successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    })

}

async function logout(req,res) {
    res.clearCookie("token")

    res.status(200).json({
        message:"u have logged out successfully"
    })
}

module.exports = { regUser, login ,logout}