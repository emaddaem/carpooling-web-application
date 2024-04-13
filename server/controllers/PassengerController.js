import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import validator from 'validator'
import Passenger from '../models/Passenger.js'
import User from '../models/User.js'

dotenv.config()

const createToken = (_mail) => {
    return jwt.sign({_mail}, process.env.SECRET, {expiresIn: '7d'})
}

export const GetPassengers = async (req, res) => {
    try {
        const passengers = await Passenger.get()
        if (passengers.length === 0) {
            res.status(200).json([])
        }
        const users = []
        for (const passenger of passengers) {
            const user = await User.findBy('ID', passenger.UserId)
            if (user) {
                users.push(user)
            }
        }
        res.status(200).json(users)
    } catch (error) {
        res.status(404).json({ error: error.message })
    }
}


export const LogIn = async (req, res) => {
    const { email, password } = req.body
    try {
        if (!email  || !password) throw ("Missing fields!!")
        if (!validator.isEmail(email)) throw ('Email not valid !!')
        await Passenger.login({ email, password })
        const token = createToken(email)
        res.status(200).json({ email, token })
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
            const token = createToken(passenger.Email)
            res.status(200).json({ email: passenger.Email, token })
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
            res.status(200).json({ error: "Modification for user failed!!" })
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}

export const DeletePassenger = async (req, res) => {
    const passenger = req.body
    const uid = req.user
    try {
        const updated = await Passenger.update(passenger, uid)
        if(updated.affectedRows === 1)
            res.status(200).json(updated)
        else 
            res.status(200).json({ error: "Modification for user failed!!" })
    } catch (error) {
        res.status(401).json({ error: error.message })
    }
}