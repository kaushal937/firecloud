const express = require('express')
const router = express.Router()

router.use(async(req, res, next)=>{
    await fetch(`${process.env.backendURL}/verifyUser`, {
        method : "POST",
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify({token : req.cookies.jwt_token})
    }).then((response)=>{
        return response.json()
    }).then((responseL2)=>{
        req.auth = responseL2.auth
        req.user = responseL2.user
    })

    next()
})

module.exports = router;