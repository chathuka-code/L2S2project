import React from "react";
import { Container, Button, Col, Row } from "react-bootstrap";

const FormButton = ({ className, type, onClick, text }) => {
  return (
    
    <Button className={className} type={type} onClick={onClick}>
      {text}
    </Button>
    
    
  );
};

export default FormButton;
