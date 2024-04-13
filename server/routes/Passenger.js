import express from 'express'
import { GetPassengers, LogIn, SignUp, UpdatePassenger, DeletePassenger } from '../controllers/PassengerController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.post('/login', LogIn)
router.post('/signup', SignUp)
router.get('/get', requireAuth, GetPassengers)
router.post('/update', requireAuth, UpdatePassenger)
router.post('/delete/:pid', requireAuth, DeletePassenger)

export default router