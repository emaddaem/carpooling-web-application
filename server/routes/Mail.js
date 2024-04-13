import express from 'express'
import { sendOneMail } from '../controllers/MailController.js'

const router = express.Router()

router.post('/one', sendOneMail)

export default router