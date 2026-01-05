import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { NavDropdown } from "react-bootstrap";

const NavBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  }


  return(
      <Navbar className="shadow-sm" bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>Medical App</Navbar.Brand>
          <Nav >
            <Nav.Link as={Link} className="mt-1 mx-2 rounded-3 text-white" to="/patients/dashboard">Dashboard</Nav.Link>
            {/* <Nav.Link as={Link} className="mt-1 mx-2 rounded-3 text-white" to="/patients/add">Patients</Nav.Link> */}
            <NavDropdown title="Appointments" className="mt-1">
              <NavDropdown.Item as={Link} to="/patients/appointments/add">
                Book Appointment
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/patients/appointments">
                View Appointments
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/patients/appointments">
                Update Appointment
              </NavDropdown.Item><NavDropdown.Item as={Link} to="/patients/appointments">
                Cancel Appointment
              </NavDropdown.Item>
            </NavDropdown>
            <Button className="mt-1  mx-4" variant="outline-primary" onClick={ ()=> navigate("/login")  }>Sign In</Button>
            <Button className="mt-1 mx-1" variant="outline-danger" onClick={ handleLogout }>Logout</Button>
          </Nav>
        </Container>
      </Navbar>
  )
};

export default NavBar;
