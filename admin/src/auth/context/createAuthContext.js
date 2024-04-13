import { createContext, useReducer, useEffect } from 'react'

export const AuthContext = createContext()

export const authReducer = (state, action) => {
    switch (action.type) {
        case 'LogIn':
            return { user: action.payload }
        case 'LogOut':
            return { user: null }
        default:
            return state;
    }
}

export const authContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, {
        user: null
    })

    useEffect(() => {
        const admin = JSON.parse(localStorage.getItem('admin'))
        if(admin) {
            dispatch({type: 'LogIn', payload: admin})
        }
    }, [])

    console.log('AuthContext state:', admin);
    
    return (
        <AuthContext.Provider value={{...state, dispatch}}>
            {children}
        </AuthContext.Provider>
    )
}