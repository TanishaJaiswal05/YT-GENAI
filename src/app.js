const express = require("express")


const app = express()  //initiat server

app.use(express.json()) //middleware to parse incoming JSON data


const authRouter = require("./routes/auth.routes")

app.use("/api/auth", authRouter) //register auth routes with the app

module.exports = app