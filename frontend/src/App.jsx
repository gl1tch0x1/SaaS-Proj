import './App.css'
// import DashboardLayout from './Pages/Dashboard/DashboardLayout'
// import LandingLayout from './Pages/LandingPage/LandingLayout'
import { AuthProvider } from './Context/AuthContext'
import RouterApp from './Router/RouterApp'

function App() {

  return (
    <>
      <AuthProvider>
        {/* <LandingLayout /> */}
        {/* <DashboardLayout /> */}
        <RouterApp />
      </AuthProvider>
    </>
  )
}

export default App;

