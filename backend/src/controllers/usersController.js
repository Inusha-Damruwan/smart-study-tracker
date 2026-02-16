const User = require('../models/User')

exports.getProfile = async (req, res) => {
  res.json({ user: req.user })
}

exports.updateProfile = async (req, res) => {
  try{
    const updates = req.body
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password')
    res.json({ user })
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}
