const User = require('../models/userModel')

const createUser = async (req, res) => {
  try {
    const {name, email, password} = req.body
    const user = new User({
      name,
      email,
      password,
    })
    const savedUser = await user.save()
    res.status(201).json(savedUser)
  } catch (err) {
    res.status(401).json({message: err.message})
  }
}

module.exports = {createUser}
