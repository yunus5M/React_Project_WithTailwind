import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../redux/store/Store';
const baseQuery = fetchBaseQuery({
    baseUrl: (window as any).RUNTIME_CONFIG.API_URL_MAIN,
    prepareHeaders: (headers, { getState, endpoint }) => {
        const authToken = (getState() as RootState).isAuth.authToken;
        if (authToken && endpoint !== 'login' && endpoint !== 'register') {
            headers.set('Authorization', `Bearer ${authToken}`);
            headers.set('X-User-Logged-In', 'true');
        } else {
            headers.set('X-User-Logged-In', 'false');
        }

        return headers;
    },
});

export default baseQuery;