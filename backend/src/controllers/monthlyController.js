const MonthlyPlan = require('../models/MonthlyPlan')

exports.list = async (req, res) => {
  try{
    const items = await MonthlyPlan.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(items)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.create = async (req, res) => {
  try{
    // require studyDate
    const { title, studyDate, description } = req.body
    if(!title || !studyDate) return res.status(400).json({ msg: 'title and studyDate are required' })
    const data = { title, studyDate, description, user: req.user._id }
    const g = await MonthlyPlan.create(data)
    res.status(201).json(g)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.update = async (req, res) => {
  try{
    const g = await MonthlyPlan.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true })
    res.json(g)
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}

exports.remove = async (req, res) => {
  try{
    await MonthlyPlan.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    res.json({ ok: true })
  }catch(err){
    console.error(err)
    res.status(500).json({ msg: 'Server error' })
  }
}
