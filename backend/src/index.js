require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/users')
const taskRoutes = require('./routes/tasks')
const goalRoutes = require('./routes/goals')
const monthlyRoutes = require('./routes/monthly')
const notificationsRoutes = require('./routes/notifications')

const app = express()
const PORT = process.env.PORT || 4000

// connect DB
connectDB()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api/goals', goalRoutes)
app.use('/api/monthly', monthlyRoutes)
app.use('/api/notifications', notificationsRoutes)

app.get('/', (req, res) => res.send({ok:true, msg:'Academic Dashboard API'}))

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})

app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`)
})
