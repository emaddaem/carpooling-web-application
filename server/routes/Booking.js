import express from 'express'
import { requireAuth } from '../middleware/authRequired.js'
import { FindBooking, AddBooking, UpdateBooking, DeleteBooking } from '../controllers/BookingController.js'

const router = express.Router()

router.use(requireAuth)

router.post('/find', FindBooking)
router.post('/add', AddBooking)
router.post('/update/:tid', UpdateBooking)
router.post('/delete/:tid', DeleteBooking)

export default router