const sessionIdToUserMap = new Map()

// const setUser = (id, user) => {
//     sessionIdToUserMap.set(id, user)
// }

// const getUser = (id) =>{
//     return sessionIdToUserMap.get(id)
// }
function setUser(id, user){
    sessionIdToUserMap.set(id, user)
}
function getUser(id){
    return sessionIdToUserMap.get(id)
}

module.exports = {
    setUser,
    getUser
}