import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Form, Button, Card } from "react-bootstrap";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const BookAppointment = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [patients, setPatients] = useState([]);

  const [formData, setFormData] = useState({
    patientId: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/patients", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setPatients(res.data));
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/patients/appointments",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      Swal.fire("Success", "Appointment booked", "success");
      navigate("/patients/appointments");
    } catch (error) {
      Swal.fire("Error", "Booking failed", "error");
    }
  };

  return (
    <Container className="d-flex justify-content-center mt-4">
      <Card className="p-4 shadow-lg rounded-4" style={{ width: "420px" }}>
        <h4 className="text-center mb-3">Book Appointment</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Patient</Form.Label>
            <Form.Select
              name="patientId"
              onChange={handleChange}
              required >
              <option value="">Select Patient</option>
              {patients.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Doctor Name</Form.Label>
            <Form.Control
              name="doctorName"
              onChange={handleChange}
              value={formData.doctorName}
              required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="appointmentDate"
              onChange={handleChange}
              value={formData.appointmentDate || Date.now}
              required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Time</Form.Label>
            <Form.Control
              type="time"
              name="appointmentTime"
              onChange={handleChange}
              value={formData.appointmentTime}
              required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Reason</Form.Label>
            <Form.Control
              name="reason"
              onChange={handleChange}
              value={formData.reason}
              required />
          </Form.Group>
          <div className="d-flex gap-2">
            <Button type="submit" className="w-50 bg-warning text-white mt-2">
              Book Appointment
            </Button>
            <Button className="w-50 bg-danger mt-2" onClick={ ()=> navigate("/patients/appointments") }>
              Cancel
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
};

export default BookAppointment;
