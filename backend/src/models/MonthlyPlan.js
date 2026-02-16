const mongoose = require('mongoose')

const MonthlyPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  // studyDate is the canonical date field for a Monthly Study Plan (YYYY-MM-DD)
  studyDate: { type: String, required: true },
  // optional longer description
  description: { type: String },
  // legacy fields (kept for backwards compatibility)
  date: { type: String },
  notes: { type: String }
}, { timestamps: true })

module.exports = mongoose.model('MonthlyPlan', MonthlyPlanSchema)
