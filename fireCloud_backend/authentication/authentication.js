const express = require('express')
const router = express.Router()
const AES = require("./hashPassword")
const getUser = require("../database/getUser")
const serializationOfUser = require("./jwtManager")

router.post('/initiateUser', (req, res)=>{
    getUser.getUserCreds(req.body.email, (data)=>{
        let encryptedPass = data[0].password

        if(AES.decrypt(encryptedPass) == req.body.password){
            res.status(200).json({token : serializationOfUser.serializeUser(data[0].email, data[0].gname)})
        }else{
            res.json({msg : "passwords_dont_match"})
        }
    })
})


router.post('/verifyUser', (req, res)=>{
    if(serializationOfUser.deserializeUser(req.body.token)){
        res.json({auth : true, user : serializationOfUser.deserializeUser(req.body.token)})
    }else{
        res.json({auth : false})
    }
})

module.exports = router;