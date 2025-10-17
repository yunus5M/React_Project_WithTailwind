import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState, persistor } from "../redux/store/Store";
import { setLoggedIn, setLogout } from "../redux/slice/authSlice";
import { User } from "../Types";
import api from "../api/rest";

const useLogin = () => {
    const authToken = useSelector((state: RootState) => state.isAuth.authToken);
    const currentUser = useSelector((state: RootState) => state.isAuth.currentUser);
    const isAuthenticated = useSelector((state: RootState) => state.isAuth.isAuthenticated);
    const dispatch = useDispatch<AppDispatch>();

    const logIn = (token: string, user: User) => {
        dispatch(setLoggedIn({ token, user }));
    };

    const logOut = async () => {
        dispatch(setLogout());
        dispatch(api.util.resetApiState());
        await persistor.purge();
    };

    return {
        authToken,
        currentUser,
        isAuthenticated,
        logIn,
        logOut
    };
};

export default useLogin;