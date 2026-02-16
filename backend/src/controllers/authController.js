const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {
  try{
    const { name, email, password } = req.body
    if(!name || !email || !password) return res.status(400).json({ msg: 'Missing fields' })
    let user = await User.findOne({ email })
    if(user) return res.status(400).json({ msg: 'User exists' })
    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password, salt)
    user = await User.create({ name, email, password: hash })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' })
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } })
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.login = async (req, res) => {
  try{
    const { email, password } = req.body
    if(!email || !password) return res.status(400).json({ msg: 'Missing fields' })
    const user = await User.findOne({ email })
    if(!user) return res.status(401).json({ message: 'Invalid credentials' })
    const match = await bcrypt.compare(password, user.password)
    if(!match) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' })
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } })
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.me = async (req, res) => {
  try{
    res.json({ user: req.user })
  }catch(err){
    res.status(500).json({ msg: 'Server error' })
  }
}
