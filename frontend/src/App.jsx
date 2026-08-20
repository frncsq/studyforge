import { Toaster } from 'react-hot-toast'
import AppRoutes from './routes/AppRoutes'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
      <Toaster position="top-right" reverseOrder={false} />
    </ThemeProvider>
  )
}

export default App
