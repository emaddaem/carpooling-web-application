import express from 'express'
import { requireAuth } from '../middleware/authRequired.js'
import { getPassengerBookings, getTotalReservedSeats,FindBooking, getTripBookings, AddBooking, UpdateBooking, DeleteBooking } from '../controllers/BookingController.js'

const router = express.Router()

router.use(requireAuth)

router.get('/passenger-bookings', getPassengerBookings)
router.get('/total-reserved-seats/:tid', getTotalReservedSeats)
router.get('/trip-bookings/:tid', getTripBookings)
router.post('/find', FindBooking)
router.post('/add', AddBooking)
router.post('/update/:tid', UpdateBooking)
router.delete('/delete/:tid', DeleteBooking)

export default router