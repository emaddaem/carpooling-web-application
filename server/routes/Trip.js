import express from 'express'
import {  
    GetOneTrip,
    GetTrips,
    AddTrip,
    FindTrip,
    UpdateTrip,
    DeleteTrip } from '../controllers/TripController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.get('/get', GetTrips)
router.get('/get/:tid', GetOneTrip)
router.post('/find', FindTrip)
router.post('/add', requireAuth, AddTrip)
router.post('/update/:tid', requireAuth, UpdateTrip)
router.post('/delete/:tid', requireAuth, DeleteTrip)

export default router