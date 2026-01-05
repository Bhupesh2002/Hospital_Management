import { useState } from "react";
import axios from "axios";
import { Form, Button, Container } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );
      if(res.data.token){
          localStorage.setItem("token", res.data.token);
          Swal.fire({ title:"Success",text:"Login Successful", icon:"success"}); 
          navigate("/patients/dashboard");
      }
      else{
        Swal.fire({
        title: "Failed",
        text: res.data.message || "Login Failed",
        icon: "error",
      });
    }
  }catch(error) {
    console.log(error.message);
    Swal.fire({title:"Failed",text:"Invalid Credentials" || res.response?.data?.message,icon:"error"});
  }
};

  return (
    <div className="d-flex flex-row align-items-center justify-content-center mt-5">
      <Container className="mt-5 w-25 shadow-lg p-4 rounded-4">
        <h3 className="text-black-50 text-center">Login</h3>
        <Form onSubmit={handleSubmit} className="mt-4">
          <Form.Control
            className="mt-4"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <Form.Control
            className="mt-4"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <Button type="submit" variant="success" className="w-100 mt-4">Login</Button>
          <p className="mt-4 text-center">
            Don't have an account?{" "}
            <Link to="/">Register</Link>
          </p>
        </Form>
      </Container>
    </div>
  );
};

export default Login;
