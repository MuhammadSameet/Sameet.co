import React, { useState } from 'react';
import {
  MDBContainer,
  MDBCol,
  MDBRow,
  MDBBtn,
  MDBIcon,
  MDBInput,
  MDBCheckbox
} from 'mdb-react-ui-kit';
import "./signup.css"
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from 'react-router';

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const SignUpfunc = () => {
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    const user = { email, password, uid: uuidv4() };
    const users = JSON.parse(localStorage.getItem("authStatus")) || [];

    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      alert("Email already exists. Please login.");
      return;
    }

    users.push(user);
    localStorage.setItem("authStatus", JSON.stringify(users));

    setEmail("");
    setPassword("");

    alert("Sign Up Successful! Please login.");
    navigate("/login"); // redirect to login after signup
  }

  return (
    <MDBContainer fluid className="p-3 my-5">
      <MDBRow>
        <MDBCol col='10' md='6'>
          <Image src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.svg"
               className="img-fluid" alt="Phone image" />
        </MDBCol>

        <MDBCol col='4' md='6'>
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

          <div className="d-flex justify-content-between mx-4 mb-4">
            <MDBCheckbox name='flexCheck' value='' id='flexCheckDefault' label='Remember me' />
            <a href="!#">Forgot password?</a>
          </div>

          <MDBBtn className="mb-4 w-100" size="lg" onClick={SignUpfunc}>Sign Up</MDBBtn>

          <div className="divider d-flex align-items-center my-4">
            <p className="text-center fw-bold mx-3 mb-0">OR</p>
          </div>

          {/* <MDBBtn className="mb-4 w-100" size="lg" style={{backgroundColor: '#3b5998'}}>
            <MDBIcon fab icon="facebook-f" className="mx-2"/>
            Continue with Facebook
          </MDBBtn>

          <MDBBtn className="mb-4 w-100" size="lg" style={{backgroundColor: '#55acee'}}>
            <MDBIcon fab icon="twitter" className="mx-2"/>
            Continue with Twitter
          </MDBBtn> */}

        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}

export default SignUp;
