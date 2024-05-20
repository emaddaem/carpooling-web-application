import { useSetLastLogoutMutation } from "state/api";
import { useAuthContext } from "./useAuthContext";

export const useLogoutHook = () => {
    const { dispatch } = useAuthContext();
    const [ setLastLogout ] = useSetLastLogoutMutation()
    
    const LogOut = async ({data, token}) => {
        localStorage.removeItem('user');
        await setLastLogout({data, token});
        console.log("🚀 ~ LogOut ~ data:", data)
        dispatch({type: 'LOGOUT'});
    }
    
    return { LogOut }
}