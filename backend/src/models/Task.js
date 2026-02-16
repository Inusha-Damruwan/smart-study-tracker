const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  date: { type: String },
  group: { type: String },
  color: { type: String },
  assigneeInitials: { type: String },
  status: { type: String, enum: ['Pending','In Progress','Done'], default: 'Pending' },
  category: { type: String, enum: ['tasks','goals','monthly'], default: 'tasks' }
}, { timestamps: true })

module.exports = mongoose.model('Task', TaskSchema)
