import React from "react";
import { Form } from "react-bootstrap";
import { Container, Row, Col } from "react-bootstrap";

const TextField = ({ label, disabled, type, className, value, onChange, maxLength }) => {
  return (
    <>
      <Container >
        <Row className="mb-3">
          <Col sm={2} />
          <Col sm={7}>
            <Form.Group className="row align-items-center" >
              <Form.Label column sm="2" >
                {label}:
              </Form.Label>
              <Col sm="10">
                <Form.Control
                  disabled={disabled}
                  type={type}
                  className={`custom-no-focus ${className}`}
                  value={value}
                  onChange={onChange}
                  maxLength={maxLength}
                  
                />
              </Col>
            </Form.Group>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default TextField;
