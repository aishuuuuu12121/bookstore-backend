require('dotenv').config()

// import express
const express = require("express")
const cors = require('cors')
require('./config/db')

const route = require('./router/route')
const appMiddleware = require('./middleware/appMiddleware')

// create server using express
const bookStoreServer = express()

bookStoreServer.use(cors())
bookStoreServer.use(express.json())
bookStoreServer.use(appMiddleware)
bookStoreServer.use(route)
bookStoreServer.use('/uploades',express.static('/uploades'))

const PORT = 3000 || process.env.PORT

bookStoreServer.get('/',(req,res)=>{
    res.send("welcome to bookstore server");
})

bookStoreServer.listen(PORT,()=>{
    console.log(`Book store server running on port ${PORT}`);
    
})