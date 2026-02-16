const jwt = require('jsonwebtoken')
const User = require('../models/User')

module.exports = async function(req, res, next){
  const authHeader = req.headers.authorization
  if(!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ msg: 'No token' })
  const token = authHeader.split(' ')[1]
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret')
    req.user = await User.findById(decoded.id).select('-password')
    if(!req.user) return res.status(401).json({ msg: 'Invalid token' })
    next()
  }catch(err){
    console.error(err)
    if(err.name === 'TokenExpiredError') return res.status(401).json({ message: 'Token expired' })
    return res.status(401).json({ message: 'Token invalid' })
  }
}
