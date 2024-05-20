import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

if(!Cookies.get('mode')) {
    Cookies.set('mode', 'light', {expires: 1})
}

const initialState = {
    mode: Cookies.get('mode')
};

export const globalSlice = createSlice({
    name: 'global',
    initialState,
    reducers: {
        setMode: (state) => {
            const newMode = state.mode === 'light' ? 'dark' : 'light';
            Cookies.set('mode', newMode);
            state.mode = newMode;
        }
    }
});

export const { setMode } = globalSlice.actions;

export default globalSlice.reducer;