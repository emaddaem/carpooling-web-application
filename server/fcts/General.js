import Driver from "../models/Driver.js"
import Admin from "../models/Admin.js"
import Passenger from "../models/Passenger.js"
import pool from "../config/dbConfig.js"

const General = {
    getDriverID: async (uid) => {
        const passenger = await Passenger.findBy('UserId', uid)
        const pid = passenger[0]?.ID
        if(!pid) throw "TC - Authorization required 1"
        const driver = await Driver.findBy('PassengerId', pid)
        const did = driver[0]?.ID
        if(!did) throw "TC - Authorization required 2"
        return did
    },
    getPassengerID: async (uid) => {
        const passenger = await Passenger.findBy('UserId', uid)
        const pid = passenger[0]?.ID
        if(!pid) throw "TC: Authorization required"
        return pid
    },
    getAdminID: async (uid) => {
        const pid = await Admin.findBy('UserId', uid)
        if(!pid) throw "TC: Authorization required"
        return pid
    },
    get: async (tablename) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT * FROM ' + tablename
            pool.query(query, (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
    add: async (tablename, data) => {
        return new Promise(async (resolve, reject) => {
            const query = 'INSERT INTO ' + tablename + ' SET ?'
            pool.query(query, data, (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
    findBy: async (tablename, col, value) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT * FROM ' + tablename + ' WHERE ?? = ?'
            pool.query(query, [col, value], (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    },
    countBy: async (tablename, col, value) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT count(*) as count FROM ' + tablename + ' WHERE ?? = ?'
            pool.query(query, [col, value], (error, results) => {
                if (error) reject(error)
                resolve(results[0].count)
            })
        })
    },
    update: async (tablename, data, id) => {
        return new Promise(async (resolve, reject) => {
            const query = 'UPDATE ' + tablename + ' SET ? WHERE ID = ?'
            pool.query(query, [data, id], (error, results) => {
                if (error) reject(error)
                console.log("🚀 ~ pool.query ~ results:", results)
                resolve(results)
            })
        })
    },
    delete: async (tablename, id) => {
        return new Promise(async (resolve, reject) => {
            const query = 'DELETE FROM ' + tablename + ' WHERE ID = ?'
            pool.query(query, id, (error, results) => {
                if (error) reject(error)
                resolve(results)
            })
        })
    }
}

export default General