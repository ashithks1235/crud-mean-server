require('dotenv').config()
require('./config/db')
const express = require('express')
const cors = require('cors')
const routes = require('./routes/routes')


const server = express()

server.use(cors())
server.use(express.json())
server.use(routes)

const PORT = 3000

server.listen(PORT,()=>{
    console.log("server started");
    
})

server.get('/',(req,res)=>{
    res.status(200).send("<h1>server started</h1>")
})