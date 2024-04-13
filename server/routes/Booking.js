import express from 'express'
import { requireAuth } from '../middleware/authRequired.js'
import {
    GetBookings,
    FindBooking,
    AddBooking,
    UpdateBooking,
    DeleteBooking } from '../controllers/BookingController.js'

const router = express.Router()

router.use(requireAuth)

router.get('/get', GetBookings)
router.post('/find', FindBooking)
router.post('/add', AddBooking)
router.post('/update/:tid', UpdateBooking)
router.post('/delete/:tid', DeleteBooking)

export default router