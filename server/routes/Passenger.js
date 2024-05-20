import express from 'express'
import { UpdatePassenger, DeletePassenger } from '../controllers/PassengerController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.post('/update', requireAuth, UpdatePassenger)
router.post('/delete', requireAuth, DeletePassenger)

export default router