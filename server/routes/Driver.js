import express from 'express'
import { GetDrivers } from '../controllers/DriverController.js'
import { requireAuth } from '../middleware/authRequired.js'

const router = express.Router()

router.use(requireAuth)
router.get('/get', GetDrivers)

export default router