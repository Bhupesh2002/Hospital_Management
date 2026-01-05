import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaUser, FaUserAlt, FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const PatientDashboard = () => {
  const [patients, setPatients] = useState([]);
  const token = localStorage.getItem("token");
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/patients",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setPatients(res.data);
      } catch (error) {
        console.error(error.response?.data?.message);
      }
    };

    fetchPatients();
  }, [token]);

  const handleDelete = async(id) => {
    const confirm = await Swal.fire({
        title:"Are You Sure?",
        text:"This Patient will be permanently Deleted!",
        icon:"warning",
        showCancelButton:true,
        confirmButtonText:"Yes, Delete!"
    });
    if(!confirm.isConfirmed) return;
    try{
        await axios.delete(`http://localhost:5000/api/patients/${id}`,{ headers:{ Authorization: `Bearer ${token}` } });
        setPatients(patients.filter( (p)=> p._id !== id ));
        Swal.fire("Deleted", "Patient removed successfully", "success");    
    }
    catch(error){
        Swal.fire("Error", "Unable to delete patient", "error");
    }
  }

  return (
    <Container className="mt-4">
      <h3 className="mb-4 text-center">My Patients</h3>
      <Row>
        {patients.length === 0 ? (
          <p className="text-center">No patients added yet</p>
        ) : (
          patients.map((patient) => (
            <Col md={4} key={patient._id} className="mt-4">
              <Card className="shadow-sm w-50 rounded-4 bg-light text-center p-3 hover-card">
                
                <div className="mb-2">
                  {patient.gender === "Male" ? (
                    <FaUser size={60} className="bg-primary p-2 rounded-circle text-white" />
                  ) : (
                    <FaUserAlt size={60} className="p-2 bg-secondary rounded-circle text-white" />
                  )}
                </div>

                <Card.Body>
                  <Card.Title>{patient.name}</Card.Title>
                  <Card.Text>
                    <strong>Age:</strong> {patient.age} <br />
                    <strong>Gender:</strong> {patient.gender} <br />
                    <strong>Phone:</strong> {patient.phone} <br />
                    <strong>City:</strong> {patient.city}
                  </Card.Text>
                  <div className="d-flex justify-content-around mt-3 text-center">
                    <Button className="rounded-4 p-2 text-white bg-warning" size="sm"
                    onClick={ ()=> navigate(`/patients/edit/${patient._id}`) }>
                        <FaEdit className="mb-1"/> Edit
                    </Button>
                    <Button className="rounded-4 p-2 text-white bg-danger" size="sm"
                    onClick={ ()=> handleDelete(patient._id) }>
                        <FaTrash className="mb-1"/> Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
      <Button className="rounded-circle position-fixed"
      style={{ bottom: "30px",right: "35px",width: "60px",height: "60px",fontSize: "22px"}}
      onClick={() => navigate("/patients/add")}>
        <FaPlus />
        </Button>
    </Container>
  );
};

export default PatientDashboard;
