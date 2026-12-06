const {v4: uuidv4} = require('uuid')
const User = require('../models/user')
const{setUser} = require('../services/auth')
const handleUserSignup = async(req , res) =>{
    const {name, email, password} = req.body
    await User.create({
        name,
        email,
        password
    })
    return res.redirect("/")
}

const handleUserLogin = async(req, res) =>{
    const {email, password} = req.body
    await User.findOne({email, password})
    const user = await User.findOne({email, password})

    if(!user)
        return res.render("login",{
    error: "Invalid User name or Password",
})

const sessionId = uuidv4();
setUser(sessionId, user)
res.cookie("uid", sessionId)

return res.redirect("/")
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}