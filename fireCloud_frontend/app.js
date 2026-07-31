require('dotenv').config()
const express = require('express')
const path = require('path')
const cookieParser = require("cookie-parser")
const multer = require("multer")

const app = express()

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json())
app.use(express.urlencoded({extended : false}))
app.use(cookieParser());

const authMiddleware = require("./middlewares/auth_var")
app.use(authMiddleware)


const landing = require("./routes/landing")
const getmedia = require("./library/getmedia")
const fileUploadProxy = require("./routes/fileUpload")

app.use(landing)
app.use(getmedia)
app.use(fileUploadProxy)

app.listen(process.env.PORT, ()=>{
    console.log(process.env.serverName+" is listening on port: "+process.env.PORT)
})