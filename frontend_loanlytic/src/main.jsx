import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import router from './router/router'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { SnackbarProvider } from 'notistack'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {/* <Provider> */}
        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
            <SnackbarProvider maxSnack={3}>
                <RouterProvider router={router} />
            </SnackbarProvider>
        </GoogleOAuthProvider>
        {/* </Provider> */}
    </StrictMode>,
)
