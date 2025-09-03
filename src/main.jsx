import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './Routes/Routes.jsx'
import { RouterProvider } from 'react-router-dom'
import AuthProveder from './Proveder/AuthProveder.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProveder>
      <RouterProvider router={router} >
    </RouterProvider>
    </AuthProveder>
  </StrictMode>,
)
