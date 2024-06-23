import express from 'express'
import { UpdatePassenger, DeletePassenger, getAllPassengerInfo } from '../controllers/PassengerController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.post('/update', requireAuth, UpdatePassenger)
router.post('/delete', requireAuth, DeletePassenger)
router.get('/get-passenger-info', requireAuth, getAllPassengerInfo)


export default router