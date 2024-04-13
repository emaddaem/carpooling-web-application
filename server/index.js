import express from 'express'
import bodyParser from 'body-parser'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'

/* Import Routes */
import PassengerRoutes from './routes/Passenger.js'
import VehicleRoutes from './routes/Vehicle.js'
import TripRoutes from './routes/Trip.js'
import DriverRoutes from './routes/Driver.js'
import BookingRoutes from './routes/Booking.js'
// import MailRoutes from './routes/Mail.js'

/* Envirenement variables */
dotenv.config()

/* Configurations */
const app = express()
app.use(express.json())
app.use(bodyParser.json())
app.use(morgan('common'))
app.use(cors())
app.use(helmet())
app.use(helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }))

/* Routes */
app.use('/passenger', PassengerRoutes)
app.use('/vehicle', VehicleRoutes)
app.use('/trip', TripRoutes)
app.use('/driver', DriverRoutes)
app.use('/booking', BookingRoutes)
// app.use('/sendMail', MailRoutes)

/* Mongoose setup */
const Port = process.env.PORT || 9000
app.listen(Port, () => {
    console.log(`Server started on port ${Port} => http://localhost:${Port}/`)
});