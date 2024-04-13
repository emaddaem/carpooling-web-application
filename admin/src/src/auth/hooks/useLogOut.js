import { useAuthContext } from "./useAuthContext"

export const useLogOutHook = () => {
    const {dispatch} = useAuthContext()
    const logout = () => {
        localStorage.removeItem('admin')
        dispatch({type: 'LogOut'})
    }
    return {logout}
}