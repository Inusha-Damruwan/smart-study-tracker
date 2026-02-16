const mongoose = require('mongoose')

const GoalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  due: { type: String },
  progress: { type: Number, min: 0, max: 100, default: 0 },
  category: { type: String }
}, { timestamps: true })

module.exports = mongoose.model('Goal', GoalSchema)
