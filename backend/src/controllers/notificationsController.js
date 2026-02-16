const Notification = require('../models/Notification')

exports.getNotifications = async (req, res, next) => {
  try{
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(100)
    res.json({ notifications })
  }catch(err){ next(err) }
}

exports.getUnreadCount = async (req, res, next) => {
  try{
    const count = await Notification.countDocuments({ user: req.user._id, read: false })
    res.json({ count })
  }catch(err){ next(err) }
}

exports.markRead = async (req, res, next) => {
  try{
    const id = req.params.id
    const n = await Notification.findOneAndUpdate({ _id: id, user: req.user._id }, { read: true }, { new: true })
    if(!n) return res.status(404).json({ msg: 'Notification not found' })
    res.json({ notification: n })
  }catch(err){ next(err) }
}
