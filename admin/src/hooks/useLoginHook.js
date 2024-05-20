import { useState } from 'react';
import { useAuthContext } from './useAuthContext';
import { useSetLogInMutation } from 'state/api';

export const useLoginHook = () => {
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(null);
    const [ setLogIn ] = useSetLogInMutation();
    const { dispatch } = useAuthContext();
    const LogIn = async (email, password) => {
        setError(null);
        setIsLoading(null);

        try {
            const response = await setLogIn({email, password});
            console.log(response)
            if(response.error) {
                setError(response.error.data.error)
                setIsLoading(false)
                return null;
            }
            if(response.data) {
                if(response.data.status === 'admin') {
                    localStorage.setItem('user', JSON.stringify(response.data.token));
                    dispatch({ type: 'LOGIN', payload: response.data.token });
                    setIsLoading(true)
                    return true;
                }else {
                    setError('Unauthorisation status user');
                    return null;
                }
            }
        } catch(error) {
            setError(error)
        }
    }
    
    return {LogIn, error, isLoading}
}