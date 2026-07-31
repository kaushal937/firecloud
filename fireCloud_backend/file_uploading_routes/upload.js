const express = require('express')
const multer = require("multer")

const storage = multer.diskStorage({
    destination : function (req, file, cb){
        return cb(null, ("../fireCloud_storage_mount/"+req.headers["req.user.name"]).toString())
    },
    filename : function (req, file, cb){
        return cb(null, `${Date.now()}-${req.headers["req.user.name"]}-${file.originalname}`)
    }
})

const upload = multer({storage : storage})

const router = express.Router()

router.post('/uploadhandler', upload.single('file'), (req, res)=>{
    res.json({msg : "done"})
})

module.exports = router;