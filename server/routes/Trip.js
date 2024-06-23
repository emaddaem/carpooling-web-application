import express from 'express'
import {  
    GetOneTrip,
    GetTrips,
    AddTrip,
    FindTrip,
    UpdateTrip,
    GetDriverTrips,
    DeleteTrip,
    updateTripStatus,
 } from '../controllers/TripController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.get('/get', GetTrips)
router.get('/get/:tid', GetOneTrip)
router.post('/find', FindTrip)
router.get('/get-driver-trips', requireAuth, GetDriverTrips)
router.post('/add', requireAuth, AddTrip)
router.post('/update/:tid', requireAuth, UpdateTrip)
router.delete('/delete/:tid', requireAuth, DeleteTrip)
router.patch('/update-status/:tid', requireAuth, updateTripStatus);


export default router