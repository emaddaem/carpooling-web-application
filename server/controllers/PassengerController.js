import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import validator from 'validator'
import Passenger from '../models/Passenger.js'
import User from '../models/User.js'
import General from '../fcts/General.js'

dotenv.config()

const createToken = (_id) => {
    return jwt.sign({_id}, process.env.SECRET, {expiresIn: '7d'})
}

export const GetPassengers = async (req, res) => {
    const uid = req.user
    try {
        const isAdmin = await General.getAdminID(uid)
        if(isAdmin > 0) {
            const passengers = await Passenger.get()
            if (passengers.length === 0) {
                res.status(200).json([])
            }
            res.status(200).json(passengers)
        }else
            res.status(404).json({error: 'Unauthorization!!'})
    } catch (error) {
        res.status(404).json({ error: error.message })
    }
}


export const LogIn = async (req, res) => {
    const { email, password } = req.body
    try {
        if (!email  || !password) throw ("Missing fields!!")
        if (!validator.isEmail(email)) throw ('Email not valid !!')
        const userId = await Passenger.login({ email, password })
        const token = createToken(userId)
        res.status(200).json({ token })
    } catch (error) {
        res.status(404).json({ error })
    }
}

export const SignUp = async (req, res) => {
    const passenger = req.body
    try {
        if (!passenger.FirstName || !passenger.LastName || !passenger.Email || !passenger.Password || !passenger.PhoneNumber || !passenger.Avatar || !passenger.CIN || !passenger.Sexe || !passenger.Nationality || !passenger.BirthOfDate) throw ("Missing fields!!")
        if (!validator.isEmail(passenger.Email)) throw ("Email not valid !!")
        if (!validator.isStrongPassword(passenger.Password)) throw ("Password not valid !!")
        const exist = await User.countBy('Email', passenger.Email)
        console.log("🚀 ~ SignUp ~ exist:", exist)
        if (exist === 0)  {
            const userId = await User.create(passenger)
            await Passenger.create(userId)
            const token = createToken(userId)
            res.status(200).json({ token })
        } else throw "Account exist!!"
    } catch (error) {
        res.status(404).json({error})
    }
}

export const UpdatePassenger = async (req, res) => {
    const passenger = req.body
    const uid = req.user
    try {
        const updated = await Passenger.update(passenger, uid)
        if(updated.affectedRows === 1)
            res.status(200).json(updated)
        else 
            res.status(200).json({ error: "updating passenger failed!!" })
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}

export const DeletePassenger = async (req, res) => {
    const uid = req.user
    console.log("🚀 ~ DeletePassenger ~ uid:", uid)
    try {
        const pid = await General.getPassengerID(uid)
        console.log("🚀 ~ DeletePassenger ~ pid:", pid)
        if(pid) {
            const deleted = await Passenger.delete(pid)
            if(deleted.affectedRows === 1)
                res.status(200).json(deleted)
            res.status(401).json({ error: "Passenger not deleted!!" })
        }
        res.status(404).json({ error: "Unauthorization!!" })
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}