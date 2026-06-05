import { baseApi } from '../../services/baseApi'

// Auth endpoints injected into the shared baseApi slice.
export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // POST /accounts/login/  ->  { access, refresh, user }
    login: builder.mutation({
      query: (credentials) => ({
        url: '/accounts/login/',
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
  overrideExisting: false,
})

export const { useLoginMutation } = authApi
