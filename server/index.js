import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';

/* Import Routes */
import UserRoutes from './routes/User.js';
import PassengerRoutes from './routes/Passenger.js';
import AdminRoutes from './routes/Admin.js';
import VehicleRoutes from './routes/Vehicle.js';
import TripRoutes from './routes/Trip.js';
import DriverRoutes from './routes/Driver.js';
import BookingRoutes from './routes/Booking.js';
import ReviewRoutes from './routes/Review.js';

/* Envirenement variables */
dotenv.config();

/* Configurations */
const app = express();
app.use(express.json());
app.use(bodyParser.json());
app.use(morgan('common'));
app.use(cors());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));
app.use('/avatar', express.static(path.join(__dirname, 'public', 'avatar')));

/* Routes */
app.use('/user', UserRoutes);
app.use('/passenger', PassengerRoutes);
app.use('/admin', AdminRoutes);
app.use('/vehicle', VehicleRoutes);
app.use('/trip', TripRoutes);
app.use('/driver', DriverRoutes);
app.use('/booking', BookingRoutes);
app.use('/review', ReviewRoutes);

/* Mongoose setup */
const Port = process.env.PORT || 9000;
app.listen(Port, () => {
    console.log(`Server started on port ${Port} => http://localhost:${Port}/`);
});
