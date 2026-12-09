const jwt = require('jsonwebtoken')
const secret = "Piyush$123#$"

// const setUser = (id, user) => {
//     sessionIdToUserMap.set(id, user)
// }

// const getUser = (id) =>{
//     return sessionIdToUserMap.get(id)
// }
function setUser(user){

  return jwt.sign(
    {
     _id : user._id,
     email : user.email,
     role: user.role
    }
    , secret
)
}
function getUser(token){
    if(!token) return null;
    try{
        return jwt.verify(token, secret)
    }catch(error){
        return null
    }
   return jwt.verify(token, secret)
}

module.exports = {
    setUser,
    getUser
}