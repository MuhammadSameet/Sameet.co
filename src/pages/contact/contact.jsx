import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { MDBInput, MDBBtn, MDBTextArea } from 'mdb-react-ui-kit';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_olnvewe', 'template_279fsqa', form.current, '2FEjyQ5RYySdpSTvA')
      .then(
        () => {
          alert('Email sent successfully!')
          form.current.reset()
        },
        (error) => alert('FAILED: ' + error.text)
      );
  };

  return (

    <form ref={form} onSubmit={sendEmail} id='form' className='text-center' style={{ width: '100%', maxWidth: '300px', margin: "15px auto" }}>
      <h2>Contact us</h2>

      <MDBInput name="name" label='Name' wrapperClass='mb-4' />

      <MDBInput name="email" type='email' label='Email address' wrapperClass='mb-4' />

      <MDBInput name="title" label='Subject' wrapperClass='mb-4' />

      <MDBTextArea name="message" wrapperClass='mb-4' label='Message' />

      <MDBBtn color='primary' type="submit" block className='my-4'>
        Send
      </MDBBtn>
    </form>
  );

};

export default Contact;
