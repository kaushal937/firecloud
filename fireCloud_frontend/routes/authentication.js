const express = require('express')
const router = express.Router()

router.get('/logout', (req, res)=>{
    if(req.auth){
        res.clearCookie("jwt_token")
        res.redirect("/")
    }else{
        res.redirect("/")
    }
})

router.post('/authenticate_with_creds', (req, res)=>{
    let email = req.body.email
    let password = req.body.password

    let payload = {email : email, password : password}
    fetch(`http://127.0.0.1:81/initiateUser`, {
        method : "POST",
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify(payload)
    }).then((response)=>{
        return response.json()
    }).then((responseL2)=>{
        if(!responseL2.msg){
            res.cookie("jwt_token", responseL2.token)
            res.json({msg : "verification_success"})
        }else{
            res.status(200).json({msg : responseL2.msg})
        }
    })
})

module.exports = router;