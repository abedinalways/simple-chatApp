import express from "express"
import http from 'http'
import { Server } from "socket.io"

//create instance and make server
const app = express()
const server = http.createServer(app)
const io = new Server(server)

//serve static file
app.use(express.static('public'))

//create connection
io.on('connection', (socket) => {
  console.log('user connected successfully ✅')
  
  //receiving data and 
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  })

  socket.on('disconncet', () => {
  console.log('user disconnected ❌')
})
})

//run server
// const PORT=4000
server.listen(3000, console.log('chatApp is listening on :3000'))