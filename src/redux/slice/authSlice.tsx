import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../Types";

interface AuthState {
    authToken: string;
    currentUser: User | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    authToken: '',
    currentUser: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: "isAuth",
    initialState,
    reducers: {
        setLoggedIn: (state, action: PayloadAction<{ token: string; user: User }>) => {
            state.authToken = action.payload.token;
            state.currentUser = action.payload.user;
            state.isAuthenticated = true;
        },
        setLogout: (state) => {
            state.authToken = "";
            state.currentUser = null;
            state.isAuthenticated = false;
        },
        setUser: (state, action: PayloadAction<User>) => {
            state.currentUser = action.payload;
        },
    },
});

export const { setLoggedIn, setLogout, setUser } = authSlice.actions;
export default authSlice.reducer;   