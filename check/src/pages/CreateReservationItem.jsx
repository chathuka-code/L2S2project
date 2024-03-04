import TextField from "../components/TextField";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import FormButton from "../components/FormButton";
import { Row, Col, Table } from "react-bootstrap";
import { toast } from "react-toastify";
import { Form } from "react-bootstrap";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";

const CreateReservationItem = () => {
  return (
    <>
      <Header className="header" />
      <NaviBar />

      <Row>
        <Col sm={3} />

        <Col sm={8}>
          <h6 className="title">Create Reservation Group</h6>
          <Tabs
            defaultActiveKey="profile"
            id="fill-tab-example"
            className="mb-3 pages-tabs"
            justify
          >
            <Tab eventKey="home" title="Item Basic Info">
              <Form.Group controlId="">
                <Form.Label>Reservation Group:</Form.Label>
                <Form.Control as="select" custom>
                  <option value="">Select...</option>
                  <option value="option1">Option 1</option>
                  <option value="option2">Option 2</option>
                  <option value="option3">Option 3</option>
                </Form.Control>
              </Form.Group>
              <TextField label="Item ID" type="text" />
              <TextField label="Item Name" type="text" />
              <Form.Group controlId="formRadio">
                <Form.Label className="d-inline-block mr-2">Time Slot Type:</Form.Label>
                <div className="form-check form-check-inline">
                  <Form.Check
                    inline
                    type="radio"
                    label="Option 1"
                    name="radioOptions"
                    value="option1"
                  />
                  <Form.Check
                    inline
                    type="radio"
                    label="Option 2"
                    name="radioOptions"
                    value="option2"
                  />
                </div>
              </Form.Group>
              <TextField label="No of Slots" type="text" />
              <Form.Group controlId="formRadio">
                <Form.Label className="d-inline-block mr-2">Time Slot Type:</Form.Label>
                <div className="form-check form-check-inline">
                  <Form.Check
                    inline
                    type="radio"
                    label="Option 1"
                    name="radioOptions"
                    value="option1"
                  />
                  <Form.Check
                    inline
                    type="radio"
                    label="Option 2"
                    name="radioOptions"
                    value="option2"
                  />
                </div>
              </Form.Group>
              <TextField label="No of Slots" type="text" />
              <TextField label="No of Slots" type="text" />
              <TextField label="No of Slots" type="text" />
            </Tab>
            <Tab eventKey="profile" title="Time Slot Settings"></Tab>
          </Tabs>
        </Col>
      </Row>
    </>
  );
};

export default CreateReservationItem;
