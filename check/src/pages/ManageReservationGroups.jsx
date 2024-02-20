import React, { useEffect, useState } from "react";
import TextField from "../components/TextField";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import FormButton from "../components/FormButton";
import axios from "axios";
import { RESERVATION_GROUP } from "../utils/constants.js";
import "../scss/pages.scss";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Table, Button, Modal } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import { Form } from "react-bootstrap";
import "react-toastify/dist/ReactToastify.css";
import { useParams } from "react-router-dom";

const BASE_URL = "http://localhost:3001";
//const RESERVATION_GROUP = "/groupcreation";

const ManageReservationGroups = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    groupId: "",
    groupName: "",
    // Add additional form fields as needed
  });
  const [editMode, setEditMode] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id) {
          const url = `${BASE_URL}${RESERVATION_GROUP}/${id}`;
          const response = await axios.get(url);

          if (response.data) {
            // Set the form data based on the fetched data
            setFormData({
              groupId: response.data.groupId,
              groupName: response.data.groupName,
            });
          } else {
            console.error("Error: Data is undefined in the response");
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [id]);

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleSave = async () => {
    try {
      if (id) {
        const url = `${BASE_URL}${RESERVATION_GROUP}/${id}`;
        await axios.put(url, formData);
        toast.success("Data saved successfully");
        // After saving, switch back to read-only mode
        setEditMode(false);
      } else {
        toast.error("Cannot save. ID is undefined.");
      }
    } catch (error) {
      console.error("Error saving data:", error);
      toast.error("Error saving data. Please try again.");
    }
  };

  const confirmDelete = async () => {
    try {
      if (id) {
        const url = `${BASE_URL}${RESERVATION_GROUP}/${id}`;
        await axios.delete(url);
        toast.success("Data deleted successfully");
        // After deletion, navigate to a relevant page
        //navigate("/dashboard");
      } else {
        toast.error("Cannot delete. ID is undefined.");
      }
    } catch (error) {
      console.error("Error deleting data:", error);
      toast.error("Error deleting data. Please try again.");
    }
    finally {
      setShowConfirmation(false);
    }
  };

  const handleDelete = () => {
    setShowConfirmation(true);
  };

  const cancelDelete = () => {
    setShowConfirmation(false);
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
            <h6 className="title">
              Manage Reservation Group
              <Button onClick={handleDelete}>Delete</Button>{" "}
              <Button onClick>Add</Button>{" "}
              <Button onClick={handleEdit}>Edit</Button>{" "}
              <Button onClick={handleSave}>Save</Button>
            </h6>

            <Form className="myForm ">
              <TextField
                className="textField custom-textfield"
                value={formData.groupId}
                label="GroupId"
                disabled
                //onChange={(e) => setGroupId(e.target.value)}
              />
              <TextField
                className="textField custom-textfield"
                value={formData.groupName}
                label="GroupName"
                disabled={!editMode}
                onChange={(e) =>
                  setFormData({ ...formData, groupName: e.target.value })
                }
              />
            </Form>
          </div>

          <Modal show={showConfirmation} onHide={cancelDelete}>
              <Modal.Header closeButton>
                <Modal.Title>Confirm Deletion</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Are you sure you want to delete this item?
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={cancelDelete}>
                  Cancel
                </Button>
                <Button variant="danger" onClick={confirmDelete}>
                  Delete
                </Button>
              </Modal.Footer>
            </Modal>
        </Col>
      </Row>
    </>
  );
};
export default ManageReservationGroups;
