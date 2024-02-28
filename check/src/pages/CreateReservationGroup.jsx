import TextField from "../components/TextField";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import FormButton from "../components/FormButton";
import { Row, Col, Table } from "react-bootstrap";
import { toast } from "react-toastify";
import { Form } from "react-bootstrap";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createReservationGroup } from "../store/actions/ReservationGroupActions";
import { checkForDuplicate } from "../store/actions/ReservationGroupActions";

const CreateReservationGroup = () => {
  const dispatch = useDispatch();

  const [groupName, setGroupName] = useState("");
  const [groupId, setGroupId] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const isDuplicated = useSelector(
    (state) => state.checkForDuplicates.checkDuplicate
  );
  const [buttonFlag, setButtonFlag] = useState(false);

  useEffect(() => {
    if (isDuplicated) {
      console.error("Reservation group Id already exists");
      setButtonFlag(true);
    } else {
      setButtonFlag(false);
    }
  }, [isDuplicated]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (groupId && groupName) {
      const data = {
        groupId: groupId.toString(),
        groupName: groupName,
      };
      //dispatch(checkForDuplicate(data.groupId));
      //console.log("isDuplicated", isDuplicated);

      dispatch(createReservationGroup(data));

      // Set the submitted data for rendering
      setSubmittedData({
        groupId: groupId,
        groupName: groupName,
      });

      //new
      setGroupId("");
      setGroupName("");
    } else {
      toast.error("please fill in all the fields");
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
                className={`textField custom-textfield ${
                  isDuplicated || groupId.length > 8 ? "error-textfield" : ""
                }`}
                value={groupId}
                label="GroupId"
                onChange={(e) => {
                  setGroupId(e.target.value);
                  dispatch(checkForDuplicate(e.target.value));
                }}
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
                disabled={buttonFlag || groupId.length > 8}
              />

              {isDuplicated && (
                <div className="error-message">Error: ID already exists</div>
              )}

              {groupId.length > 8 && (
                <div className="error-message">Error: Group ID cannot exceed 8 characters</div>
              )}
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
