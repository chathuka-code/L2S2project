import React, { useEffect, useState } from "react";
import TextField from "../components/TextField";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import FormButton from "../components/FormButton";


import "../scss/pages.scss";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Table } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import { Form } from "react-bootstrap";
import "react-toastify/dist/ReactToastify.css";
import { UseDispatch, useSelector } from "react-redux";
import { createReservationGroup } from "../store/actions/ReservationGroupActions";

//const BASE_URL = process.env.REACT_APP_BASE_URL;


const CreateReservationGroup = () => {
  const navigate = useNavigate();
  const dispatch = UseDispatch();
  const reservationGroupData = useSelector((state) => state.createReservationGroup);
  const [groupName, setGroupName] = useState("");
  const [groupId, setGroupId] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (groupId && groupName) {
        const data = {
          groupId: groupId.toString(),
          groupName: groupName,
        };
        console.log(data);
        const url = `${BASE_URL}${RESERVATION_GROUP}`;
        console.log(url);

        const response = await axios.post(url, data, {
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.status === 201) {
          toast.success("Successfully added reservation group", {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
          });

          // Set the submitted data for rendering
          setSubmittedData({
            groupId: groupId,
            groupName: groupName,
          });

          //new
          setGroupId("");
          setGroupName("");
        }
      }
    } catch (error) {
      toast.error(error?.message, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
      });
    }
  };
  return (
    <>
      <ToastContainer />

      <Header className="header"></Header>
      <Row>
        <NaviBar></NaviBar>
        <Col sm={2} />
        <Col sm={10}>
          <div className="form-container">
            <h6 className="title">Create Reservation Group</h6>
            <Form onSubmit={handleSubmit} className="myForm">
              <TextField
                className="textField custom-textfield"
                value={groupId}
                label="GroupId"
                onChange={(e) => setGroupId(e.target.value)}
              />
              <TextField
                className="textField custom-textfield"
                value={groupName}
                label="GroupName"
                onChange={(e) => setGroupName(e.target.value)}
              />

              <FormButton
                type="submit"
                text="Submit"
                className="button-style"
              />
            </Form>
            <div className="table-custom">
              {submittedData && (
                <Table striped bordered hover>
                  <tbody>
                    <tr>
                      <th>GroupId</th>
                      <th>GroupName</th>
                    </tr>
                  </tbody>
                  <tbody>
                    <tr>
                      <td>{submittedData.groupId}</td>
                      <td>{submittedData.groupName}</td>
                    </tr>
                  </tbody>
                </Table>
              )}
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default CreateReservationGroup;
