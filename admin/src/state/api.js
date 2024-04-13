import { createApi, fetchBaseQuery } from 'reduxjs/toolkit/query/react'

export const api = createApi({
    baseQuery: fetchBaseQuery({baseUrl: process.env.REACT_APP_BASE_URL}),
    reducerPath: 'AdminApi',
    tagTypes: ['Admin'],
    endPoints: (build) => ({
        getAdmin: build.query({
            query: ({Id, Token}) => ({
                url: `admin/${Id}`,
                headers: {'authorization': `Carppoling _ Bearer ${Token}`}
            }),
            providesTags: ['Admin']
        })
    })
})

export const { useGetAdminQuery } = api