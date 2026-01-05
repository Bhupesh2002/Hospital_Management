import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import Swal from 'sweetalert2';
import { Button, Container, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Register = () => {

  const navigate = useNavigate();

  const [formdata, setFormData] = useState({
    username:"",
    email:"",
    password:""
  });
  
  const handleChange = (e) => {
    setFormData({...formdata,[e.target.name]:e.target.value});
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:5000/api/auth/register",formdata);
      Swal.Fire({ title:"Success", text:"Registration Successful" ,icon:"success"});
      console.log(res.data);
      navigate("/login");
    }
    catch(error){
      console.log(error.message);
    }
  }
  return (
  <div className='d-flex justify-content-center align-items-center mt-3'>
    <Container className='mt-5 shadow-lg p-4 w-25 rounded-4'>
      <h3 className='text-black-50 text-center'>Register</h3>
      <Form onSubmit={ handleSubmit } className='mt-4'>
        <Form.Control
            className="mt-4"
            name="username"
            placeholder="Username"
            onChange={handleChange}
            value={formdata.username}/>
          <Form.Control
            className="mt-4"
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            value={formdata.email}/>
          <Form.Control
          className='mt-4'
          name='password'
          type='password'
          placeholder='Password'
          onChange={handleChange}
          value={formdata.password}/>
          <Button type='submit' className='w-100 mt-4' variant='primary'>Register</Button>
          <p className="mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </Form>
    </Container> 
  </div>
  )
}

export default Register;