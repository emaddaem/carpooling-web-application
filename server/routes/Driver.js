import express from 'express'
import { GetDrivers, getDriverId, AddDriver } from '../controllers/DriverController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.use(requireAuth)
router.get('/get', GetDrivers)
router.get('/getId', getDriverId)
router.post('/add', AddDriver)

export default router