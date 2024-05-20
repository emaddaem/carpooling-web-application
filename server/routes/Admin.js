import express from 'express'
import { Dashboard, UpdateProfil, GetAdmin, UpdateAdmin, GetDrivers, GetTrips, GetBookings, GetPassengers, LogOut } from '../controllers/AdminController.js'
import { requireAuth } from '../middleware/authRequired.js'
import  multer from 'multer';

const router = express.Router()

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/avatar')
    },  
    filename: (req, file, cb) => {
        console.log('PASSED!');
        cb(null, `${Date.now()}_${file.originalname}`)
    },
})

const upload = multer({ storage })

router.get('/dashboard', requireAuth, Dashboard)
router.get('/my', requireAuth, GetAdmin)
router.get('/getPassengers', requireAuth, GetPassengers)
router.get('/GetBookings', requireAuth, GetBookings)
router.get('/GetTrips', requireAuth, GetTrips)
router.get('/GetDrivers', requireAuth, GetDrivers)
router.post('/avatar/update', requireAuth, upload.single('profil'), UpdateProfil)
router.post('/logout', requireAuth, LogOut)
router.post('/update', requireAuth, UpdateAdmin)

export default router