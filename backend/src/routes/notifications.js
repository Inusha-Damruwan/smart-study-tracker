const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const controller = require('../controllers/notificationsController')

router.get('/', auth, controller.getNotifications)
router.get('/unread-count', auth, controller.getUnreadCount)
router.patch('/:id/read', auth, controller.markRead)

module.exports = router
