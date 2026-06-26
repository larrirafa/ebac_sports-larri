import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://fake-api-tau.vercel.app/api/ebac_sports'
  }),
  endpoints: builder => ({
    getProdutos: builder.query({
      query: () => '/produtos'
    })
  })
})

export const {
  useGetProdutosQuery
} = api
