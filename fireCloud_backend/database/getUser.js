const db = require("./database")
const queries = require("./querylist")

function getUserCreds(email, cb){
    db.pool((connection)=>{
        connection.query(queries.getUserByEmail, [email], (err, data) =>{
            if(err || data.length > 1){
                console.log("Line 8: database/getUser.js")
            }else{
                cb(data)
            }
        })
        connection.release()
    })
}

module.exports = {
    getUserCreds
}