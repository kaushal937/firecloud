require('dotenv').config()
const express = require("express")
const db = require('./database/database')
const multer = require("multer")

const app = express()


app.use(express.json())
app.use(express.urlencoded({extended : false}))
const upload = multer({dest : "../fireCloud_storage_mount"})

const authentication = require('./authentication/authentication')
const fileUpload = require('./file_uploading_routes/upload')

app.use(authentication)
app.use(fileUpload)

app.listen(process.env.PORT, ()=>{
    // console.log(process.env.serverName+" is listening on port: "+process.env.PORT)
})