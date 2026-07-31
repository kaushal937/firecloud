require('dotenv').config();
const express = require('express');

//configuration
const router = express.Router();

//get-media
router.get("/getlibrary/:type/:name", (req, res)=>{
    if(req.params.type == "css"){
        res.sendFile("/"+req.params.name+".css", {root:'./views/library/css'}, (e)=>{
            res.sendFile("/miscellaneous/error.txt", {root:'.'}, (e) =>{
                if(e){res.end()}
            })
        })
    }else if(req.params.type == "js"){
        res.sendFile("/"+req.params.name+".js", {root:'./views/library/js'}, (e)=>{
            res.sendFile("/miscellaneous/error.txt", {root:'.'}, (e) =>{
                if(e){res.end()}
            })
        })
    }else if(req.params.type == "media"){
        res.sendFile("/"+req.params.name, {root:'./views/library/media'}, (e)=>{
            res.sendFile("/miscellaneous/error.txt", {root:'.'}, (e) =>{
                if(e){res.end()}
            })
        })
    }else{
        res.sendFile("/miscellaneous/error.txt", {root:'.'}, (e) =>{
            if(e){res.end()}
        })
    }
})

module.exports = router