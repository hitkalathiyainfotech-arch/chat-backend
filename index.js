import express from 'express'
import logger from "morgan"
import cors from 'cors'
import 'dotenv/config'
import http from 'http'
import { Server } from 'socket.io'

const app = express();

const server = http.createServer(app);

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }))
app.use(logger("dev"))

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {

  socket.on('chat message', (msg) => {
    if (String(msg.text).toLocaleLowerCase() == String("Hi").toLocaleLowerCase()) {
      io.emit('chat message', "Hello How can Help You");
    }
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
  });
})

const PORT = process.env.PORT || 4000;

server.listen(PORT, (err) => {
  if (err) {
    console.log("Error while Server listen")
  }
  console.log(`Server is listening on PORT: ${PORT}`)
})