const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const userRoutes = require('./routes/userRoutes')
const app = express()
dotenv.config()

app.use(express.json())
app.use('/users/', userRoutes)

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('Db was Connected Successfully...!')
  })
  .catch(error => {
    console.log(`Error : ${error}`)
  })

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server started and running at ${PORT}`)
})
