import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Form, Button, Card } from "react-bootstrap";
import Swal from "sweetalert2";

const EditAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  });

  const formatDate = (date) => {
    if (!date) return '';
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return '';
    }
    return dateObj.toISOString().split('T')[0];
  };

  const token = localStorage.getItem("token");
  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/appointments/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setFormData(res.data);
      } catch (error) {
        Swal.fire("Error", "Fai led to load appointment", "error");
      }
    };
    fetchAppointment();
  }, [id, token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/appointments/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      Swal.fire("Success", "Appointment Updated", "success");
      navigate("/patients/appointments");
    } catch (error) {
      Swal.fire("Error", "Update Failed", "error");
    }
  };

  return (
    <Container className="mt-5 d-flex justify-content-center">
      <Card className="p-4 shadow" style={{ width: "400px" }}>
        <h4 className="text-center mb-3">Edit Appointment</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Doctor Name</Form.Label>
            <Form.Control
              name="doctorName"
              value={formData.doctorName}
              onChange={handleChange}
              required/>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="appointmentDate"
              value={formatDate(formData.appointmentDate)}
              onChange={handleChange}
              required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Time</Form.Label>
            <Form.Control
              type="time"
              name="appointmentTime"
              value={formData.appointmentTime}
              onChange={handleChange}
              required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Reason</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="reason"
              value={formData.reason}
              onChange={handleChange}/>
          </Form.Group>
          <div className="d-flex gap-2 mt-5">
            <Button type="submit" className="w-50">
              Update Appointment
            </Button>
            <Button className="w-50" onClick={ ()=> navigate("/patients/appointments") } variant="danger">
              Back
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
};

export default EditAppointment;
