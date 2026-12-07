const {getUser} = require("../services/auth")
// const restrictToLoggedinUserOnly = async(req, res, next) =>{
//      console.log(req.cookie)
//     const userUid = req.cookie?.uid;


//     if(!userUid) return res.redirct("login");
//     const user = getUser(userUid)

//     if(!user) return res.redirct("/login");

//     req.user = user
//     next()
// }
async function restrictToLoggedinUserOnly(req, res, next){
    const userUid = req.cookies?.uid;

    if(!userUid) return res.redirect('/login');
    const user = getUser(userUid);

if(!userUid) return res.redirect('/login');
    req.user = user;
next()
}

async function checkAuth(req, res, next){
     const userUid = req.cookies?.uid;
    const user = getUser(userUid);
    req.user = user;
next()
}

module.exports = {
    restrictToLoggedinUserOnly,
    checkAuth
}