const jwt = require("jsonwebtoken")

function serializeUser(email, name){
    let payload = {
        _id : email,
        name : name
    }

    return jwt.sign(payload, process.env.JWT_SECRET, {expiresIn : "1h"})
}

function deserializeUser(token){
    if(!token) return false
    try{
        return jwt.verify(token, process.env.JWT_SECRET)
    }catch(e){
        if(e == "TokenExpiredError"){
            return false
        }else{
            return false
        }
    }
}

module.exports = {
    serializeUser,
    deserializeUser
}