const {getUser} = require("../services/auth")
const restrictToLoggedinUserOnly = (req, res, next) =>{
     console.log(req.cookie)
    const userUid = req.cookie?.uid;


    if(!userUid) return res.redirct("login");
    const user = getUser(userUid)

    if(!user) return res.redirct("/login");

    req.user = user
    next()
}

module.exports = {
    restrictToLoggedinUserOnly,
}