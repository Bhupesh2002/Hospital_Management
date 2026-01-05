import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import NavBar from "./components/Navbar"
import Login from "./pages/Login"
import Register from "./pages/Register"
import PatientDashboard from "./pages/PatientsDashboard"
import AddPatient from "./pages/AddPatient"
import EditPatient from "./pages/EditPatient"
import BookAppointment from "./pages/BookAppointment"
import Appointments from "./pages/Appointments"
import EditAppointment from "./pages/EditAppointment"

function App(){
  return(
    <>
      <Router>
        <NavBar/>
        <Routes>
          <Route path="/" element={ <Register/> } />
          <Route path="/login" element={ <Login/> } />
          <Route path="/patients/dashboard" element={ <PatientDashboard/> }/>
          <Route path="/patients/add" element={ <AddPatient/> }/>
          <Route path="/patients/edit/:id" element={ <EditPatient/> }/>
          <Route path="/patients/appointments/add" element={ <BookAppointment/> }/>
          <Route path="/patients/appointments" element={ <Appointments/> }/>
          <Route path="/patients/appointments/edit/:id" element={ <EditAppointment/> }/>
        </Routes>
      </Router>
    </>
  )
}

export default App;