import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
        const res = await axios.get(
            "http://localhost:5000/api/appointments",
            {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            }
        );
        setAppointments(res.data);
        } catch (error) {
        console.error(error.message);
        }
    };

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
        title: "Cancel Appointment?",
        text: "This appointment will be cancelled",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, cancel",
        });

        if (!confirm.isConfirmed) return;

        try {
        await axios.delete(
            `http://localhost:5000/api/appointments/${id}`,
            {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            }
        );
        setAppointments(
            appointments.filter((a) => a._id !== id)
        );

        Swal.fire("Cancelled", "Appointment cancelled", "success");
        } catch (error) {
        Swal.fire("Error", "Unable to cancel appointment", "error");
        }
    };

    return (
        <Container className="mt-4">
        <h3 className="text-center mb-4">Appointments</h3>
        <Row>
            {appointments.length === 0 ? (
            <p className="text-center">No appointments found</p>
            ) : (
            appointments.map((appointment) => (
                <Col md={4} key={appointment._id} className="mb-4">
                <Card className="shadow-sm rounded-4 h-100 hover-card">
                    <Card.Body>
                    <Card.Title>
                        Dr.{appointment.doctorName}
                    </Card.Title>
                    <Card.Text>
                        <strong>Patient:</strong>{" "}
                        {appointment.patientId?.name}
                        <br />
                        <strong>Date:</strong>{" "}
                        {appointment.appointmentDate}
                        <br />
                        <strong>Time:</strong>{" "}
                        {appointment.appointmentTime}
                        <br />
                        <strong>Reason:</strong>{" "}
                        <strong>{appointment.reason || "N/A"}</strong>
                    </Card.Text>
                    <div className="d-flex justify-content-between mt-3">
                        <Button
                        variant="primary"
                        size="sm"
                        onClick={() => navigate(`/patients/appointments/edit/${appointment._id}`)}>
                        <FaEdit  className="mb-1"/> Edit
                        </Button>
                        <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(appointment._id)}>
                        <FaTrash className="mb-1"/>Cancel
                        </Button>
                    </div>
                    </Card.Body>
                </Card>
                </Col>
            ))
            )}
        </Row>
    </Container>
    );
};

export default Appointments;
