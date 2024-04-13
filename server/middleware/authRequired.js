import  jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import User from '../models/User.js';

dotenv.config();

export const requireAuth = async (req, res, next) => {
    const { authorization } = req.headers
    if (!authorization) {
        return res.status(401).json({error: 'Authorization token required'})
    }
    const token = authorization.split('Bearer ')[1]
    try {
        const {_mail} = jwt.verify(token, process.env.SECRET)
        if(_mail) {
            const user = await User.findBy('Email', _mail)
            const uid = user[0]?.ID
            if(uid){
                req.user = uid
                next()
            }else
                res.status(404).json({error: 'User not found!!'})
        }else
            res.status(401).json({error: 'Token not verified !!'})
    } catch (error) {
        res.status(401).json({error: 'Request is not authorized !!'})
    }
}