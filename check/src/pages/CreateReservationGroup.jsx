import TextField from "../components/TextField";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import FormButton from "../components/FormButton";
import { Row, Col, Table } from "react-bootstrap";
import { toast } from "react-toastify";
import { Form } from "react-bootstrap";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createReservationGroup } from "../store/actions/ReservationGroupActions";

const CreateReservationGroup = () => {
  const dispatch = useDispatch();

  const [groupName, setGroupName] = useState("");
  const [groupId, setGroupId] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (groupId && groupName) {
      const data = {
        groupId: groupId.toString(),
        groupName: groupName,
      };

      try {
        dispatch(createReservationGroup(data));
        toast.success("Reservation group created successfully!");
        // Rest of your code for success handling
      } catch (error) {
        toast.error("An error occurred. Please try again later.");
        // Handle the error, you might want to log it or display a message
      }

      // Set the submitted data for rendering
      setSubmittedData({
        groupId: groupId,
        groupName: groupName,
      });

      //new
      setGroupId("");
      setGroupName("");
    }
  };

  return (
    <>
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
