import pool from "../config/dbConfig.js"

const General = {
    getDriverID: async (uid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT D.ID as did FROM Users U JOIN Passengers P ON U.ID = P.UserId AND U.ID = ? JOIN Drivers D ON P.ID = D.PassengerId'
            pool.query(query, [uid], (error, results) => {
                if (error) reject(error)
                resolve(results[0].did)
            })
        })
    },
    getPassengerID: async (uid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT P.ID as pid FROM Users U JOIN Passengers P ON U.ID = P.UserId AND U.ID = ?'
            pool.query(query, [uid], (error, results) => {
                if (error) reject(error)
                resolve(results[0].pid)
            })
        })
    },
    getAdminID: async (uid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT A.ID as aid FROM Users U JOIN Admins A ON U.ID = A.UserId AND U.ID = ?'
            pool.query(query, [uid], (error, results) => {
                if (error) reject(error)
                resolve(results[0].aid)
            })
        })
    },
    getUserIDfromPassengerID: async (pid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT UserId FROM Passengers WHERE ID = ?'
            pool.query(query, [pid], (error, results) => {
                if (error) reject(error)
                resolve(results[0].userId)
            })
        })
    },
    getUserIDfromAdminID: async (aid) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT userId FROM Admins WHERE ID = ?'
            pool.query(query, [aid], (error, results) => {
                if (error) reject(error)
                resolve(results[0].userId)
            })
        })
    },
    getDriverIDfromPassengerID: async (pid) => {
        return new Promise((resolve, reject) => {
            const query = 'SELECT d.ID AS did FROM Passengers p, Drivers d WHERE p.ID = d.PassengerId AND p.ID = ?';
            pool.query(query, [pid], (error, results) => {
                if (error) {
                    reject(error);
                } else if (results.length === 0 || !results[0].did) {
                    resolve(null);
                } else {
                    resolve(results[0].did);
                }
            });
        });
    },
    getVehicleID: async (did) => {
        return new Promise(async (resolve, reject) => {
            const query = 'SELECT V.ID as vid FROM Vehicles V JOIN Drivers D ON V.DriverId = D.ID AND D.ID = ?'
            pool.query(query, [did], (error, results) => {
                if (error) reject(error)
                resolve(results[0].vid)
            })
        })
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
                resolve(results)
            })
        })
    },
    // update: async (tablename, column, value, id) => {
    //     return new Promise((resolve, reject) => {
    //         const query = 'UPDATE ' + tablename + ' SET ' + column + ' = ? WHERE ID = ?';
    //         pool.query(query, [value, id], (error, results) => {
    //             if (error) {
    //                 return reject(error);
    //             }
    //             resolve(results);
    //         });
    //     });
    // },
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