import React, { useState } from 'react';
import {
  MDBBtn,
  MDBContainer,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBRow,
  MDBCol,
  MDBIcon,
  MDBInput
} from 'mdb-react-ui-kit';
import './login.css';
import { useNavigate } from 'react-router';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginFunc = () => {
    const fetchSignUpData = localStorage.getItem("authStatus");
    const users = fetchSignUpData ? JSON.parse(fetchSignUpData) : [];

    if (users.length === 0) {
      alert("No user found! Please sign up first.");
      return;
    }

    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      alert("Login Success!");
      localStorage.setItem("userLoggedIn", JSON.stringify(foundUser));
      navigate("/"); // redirect to home
    } else {
      alert("Wrong email or password!");
    }
  };

  return (
    <MDBContainer className="my-5">
      <MDBCard>
        <MDBRow className='g-0'>
          <MDBCol md='6'>
            <MDBCardImage 
              src='https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/img1.webp' 
              alt="login form" 
              className='rounded-start w-100' 
            />
          </MDBCol>

          <MDBCol md='6'>
            <MDBCardBody className='d-flex flex-column'>
              <div className='d-flex flex-row mt-2'>
                <MDBIcon fas icon="cubes fa-3x me-3" style={{ color: '#ff6219' }} />
                <span className="h1 fw-bold mb-0">Logo</span>
              </div>

              <h5 className="fw-normal my-4 pb-3">Sign into your account</h5>

              <MDBInput
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                wrapperClass='mb-4'
                label='Email address'
                type='email'
                size="lg"
              />

              <MDBInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                wrapperClass='mb-4'
                label='Password'
                type='password'
                size="lg"
              />

              <MDBBtn 
                className="mb-4 px-5" 
                color='dark' 
                size='lg' 
                onClick={loginFunc}
              >
                Login
              </MDBBtn>

              <a className="small text-muted" href="#!">Forgot password?</a>
              <p className="mb-5 pb-lg-2">
                Don't have an account? <a href="/signup">Register here</a>
              </p>

            </MDBCardBody>
          </MDBCol>
        </MDBRow>
      </MDBCard>
    </MDBContainer>
  );
}

export default Login;
