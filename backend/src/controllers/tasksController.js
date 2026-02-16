const Task = require('../models/Task')

exports.list = async (req, res) => {
  try{
    const items = await Task.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(items)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.create = async (req, res) => {
  try{
    const data = { ...req.body, user: req.user._id }
    const t = await Task.create(data)
    res.status(201).json(t)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.update = async (req, res) => {
  try{
    const t = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true })
    res.json(t)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.remove = async (req, res) => {
  try{
    await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    res.json({ ok: true })
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}
