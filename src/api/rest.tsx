import { createApi } from '@reduxjs/toolkit/query/react';
import baseQuery from './baseQuery';


const api = createApi({
    reducerPath: 'api',
    baseQuery,
    tagTypes: [''],
    endpoints: (builder) => ({
    })

});

export default api;