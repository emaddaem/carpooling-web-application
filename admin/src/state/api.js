import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: process.env.REACT_APP_BASE_URL }),
    reducerPath: 'AdminApi',
    tagTypes: [
        'Dashboard',
        'UpAdminProfil',
        'UpAdmin',
        'LogOut',
        'Admin',
        'Trips',
        'Bookings',
        'Passengers',
        'Drivers',
        'LogIn',
    ],
    endpoints: (build) => ({
        getDashboard: build.query({
            query: ({token}) => ({
                url: 'admin/dashboard',
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${token}`
                },
            }),
            providesTags: ['Dashboard']
        }),
        setUpAdminProfil: build.mutation({
            query: ({file, oldFile, token}) => ({
                url: 'admin/avatar/update',
                method: 'POST',
                headers: {
                    'authorization': `Bearer ${token}`,
                    'old': oldFile,
                },
                body: file
            }),
            invalidatesTags: ['UpAdminProfil'],
        }),
        setUpAdmin: build.mutation({
            query: ({data, token}) => ({
                url: 'admin/update',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data)
            }),
            providesTags: ['UpAdmin']
        }),
        setLastLogout: build.mutation({
            query: ({data, token}) => ({
                url: 'admin/logout',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data)
            }),
            providesTags: ['LogOut']
        }),
        getAdmin: build.query({
            query: ({token}) => ({
                url: 'admin/my',
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${token}`
                },
            }),
            providesTags: ['Admin']
        }),
        getDrivers: build.query({
            query: ({page, pageSize, token}) => ({
                url: 'admin/getDrivers',
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${token}`
                },
                params: { page, pageSize },
            }),
            providesTags: ['Drivers']
        }),
        getTrips: build.query({
            query: ({page, pageSize, token}) => ({
                url: 'admin/getTrips',
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${token}`
                },
                params: { page, pageSize },
            }),
            providesTags: ['Bookings']
        }),
        getBookings: build.query({
            query: ({page, pageSize, token}) => ({
                url: 'admin/getBookings',
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${token}`
                },
                params: { page, pageSize },
            }),
            providesTags: ['Bookings']
        }),
        getPassengers: build.query({
            query: ({page, pageSize, token}) => ({
                url: 'admin/getPassengers',
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${token}`
                },
                params: { page, pageSize },
            }),
            providesTags: ['Passengers']
        }),
        setLogIn: build.mutation({
            query: ({email, password}) => ({
                url: 'user/login',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({email, password})
            }),
            providesTags: ['LogIn']
        })
    })
})

export const {
    useGetDashboardQuery,
    useSetUpAdminProfilMutation,
    useSetUpAdminMutation,
    useSetLastLogoutMutation,
    useGetAdminQuery,
    useGetTripsQuery,
    useGetBookingsQuery,
    useGetPassengersQuery,
    useGetDriversQuery,
    useSetLogInMutation,
} = api;