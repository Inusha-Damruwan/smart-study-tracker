const Goal = require('../models/Goal')

exports.list = async (req, res) => {
  try{
    const items = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(items)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.create = async (req, res) => {
  try{
    const data = { ...req.body, user: req.user._id }
    const g = await Goal.create(data)
    res.status(201).json(g)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.update = async (req, res) => {
  try{
    const g = await Goal.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true })
    res.json(g)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.remove = async (req, res) => {
  try{
    await Goal.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    res.json({ ok: true })
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}
