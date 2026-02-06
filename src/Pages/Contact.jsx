import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Swal from "sweetalert2";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      icon: "success",
      title: "Thank you!",
      text: "Your message has been sent to Naz Recipes",
      showConfirmButton: true,
      confirmButtonColor: "#343a40",
    });

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <div className="container-fluid py-3 px-3">
        <div className="row justify-content-center mx-0">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5 px-0">
            <h2 className="fw-bold text-center mb-4" style={{ color: "#333" }}>
              Contact Us
            </h2>

            <Form 
              onSubmit={handleSubmit} 
              className="p-3 p-md-4 shadow-sm rounded-4 border bg-white"
            >
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-secondary">Full Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="py-2"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-secondary">Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="py-2"
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="small fw-bold text-secondary">Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Write your message..."
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="py-2"
                />
              </Form.Group>

              <div className="d-grid">
                <Button variant="dark" type="submit" className="py-2 fw-bold rounded-3">
                  Send Message
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;