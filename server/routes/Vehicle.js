import express from 'express'
import {  
    GetVehicles,
    GetDriverVehicles,
    AddVehicle,
    FindVehicle,
    UpdateVehicle,
    DeleteVehicle } from '../controllers/VehicleController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.use(requireAuth)

router.get('/get', GetVehicles)
router.get('/get/:did', GetDriverVehicles)
router.post('/add', AddVehicle)
router.post('/find', FindVehicle)
router.post('/update/:vid', UpdateVehicle)
router.post('/delete/:vid', DeleteVehicle)

export default router