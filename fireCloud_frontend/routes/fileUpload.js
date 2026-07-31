const express = require('express')
const router = express.Router()

const {Readable} = require("node:stream")


router.post('/fileUpload', async (req, res)=>{
    if(!req.auth){
        res.status(401).end()
    }else{
        const headers = new Headers(req.headers);

        headers.set("req.auth", req.auth);
        headers.set("req.user.name", req.user.name);

        var url = "http://127.0.0.1:81/uploadhandler"

        const response = await fetch(url, {
        method: req.method,
        headers: headers,
        body:
            req.method === "GET" || req.method === "HEAD"
                ? undefined
                : req,
        duplex: "half"
    });

    res.statusCode = response.status;

    response.headers.forEach((value, key) => {
        res.setHeader(key, value);
    });

    if (!response.body) {
        return res.end();
    }

    Readable.fromWeb(response.body).pipe(res);
    }
})

module.exports = router;