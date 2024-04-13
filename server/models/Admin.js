import pool from '../config/dbConfig.js'
import User from './User.js'

// Admin Schema
const adminSchema =
    `
        CREATE TABLE IF NOT EXISTS Admins (
            ID INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            UserId INT NOT NULL,
            Password2 VARCHAR(4) NOT NULL,
            CONSTRAINT fk_User_Admin FOREIGN KEY (UserId) REFERENCES Users(ID)
        )
    `

// Create table
pool.query(adminSchema, (error) => {
    if(error) {
        console.log('Admin Table: ', error)
        return
    }
})

const Admin = {
    login: async function ({ email, password }) {
        return new Promise(async (resolve, reject) => {
            const user = await User.findBy('Email', email)
            const {ID, Email, Password} = user[0]
            const passenger = await this.findBy('ID', ID)
            if (passenger) {
                const match = await bcrypt.compare(password, Password)
                if (match) resolve(Email)
                else reject('Password not matching !!')
            } else reject('User not found !!')
        })
    }
}

export default Admin