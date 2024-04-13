import { useState } from "react"
import { useAuthContext } from "./useAuthContext"

export const useLogInHook = () => {
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [LogIn] = useSetMutation()
    const { dispatch } = useAuthContext()

    const login = async ({email, password}) => {
        setIsLoading(true);
        setError('');
        try {
            const {data, error} = await LogIn({email, password})
            if(error)
                setError(error)
            else {
                localStorage.setItem('admin', JSON.stringify(data))
                dispatch({type: 'LogIn', payload: data})
                setError('')
                return data
            }
        } catch (error) {
            setError(error)
        } finally {
            setIsLoading(false)
        }
    }

    return {login, isLoading, error}
}