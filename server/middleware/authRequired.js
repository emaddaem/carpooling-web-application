import  jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import Passenger from '../models/Passenger.js';
import Admin from '../models/Admin.js';

dotenv.config();

export const requireAuth = async (req, res, next) => {
    const { authorization } = req.headers
    if (!authorization) {
        return res.status(401).json({error: 'Authorization token required'})
    }
    const token = authorization.split('Bearer ')[1]
    try {
        const {_id, _user} = jwt.verify(token, process.env.SECRET)
        if(_id && _user) {
            var user
            if (_user == 'admin'){
                user = await Admin.findBy('ID', _id)
                const aid = user[0]?.ID
                if(aid){
                    req.admin = aid
                    return next()
                }
            } else if (_user == 'passenger'){
                user = await Passenger.findBy('ID', _id)
                const pid = user[0]?.ID
                if(pid){
                    req.passenger = pid
                    return next()
                }
            }
            res.status(404).json({error: 'User not found!!'})
        }else
            res.status(401).json({error: 'Token not verified !!'})
    } catch (error) {
        res.status(401).json({error: 'Request is not authorized !!'})
    }
}