import { RouterProvider } from '@tanstack/react-router'
import { router } from '@/app/router'
import { AuthProvider } from '@/auth/auth-provider'

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
