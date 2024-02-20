import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Form,
  Dropdown,
  Modal,
} from "react-bootstrap";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import { RESERVATION_GROUP } from "../utils/constants.js";
import "react-toastify/dist/ReactToastify.css";
import "../scss/pages.scss";

const BASE_URL = "http://localhost:3001";

// ... (imports and constants remain the same)

const ReservationGroupList = () => {
  const [data, setData] = useState([]);
  var [selectedId, setSelectedId] = useState("");
  const navigate = useNavigate();
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const url = `${BASE_URL}${RESERVATION_GROUP}`;
        const response = await axios.get(url);
        if (response.data) {
          const newData = response.data.map(({ id, groupId, groupName }) => ({
            id,
            groupId,
            groupName,
          }));
          setData(newData);
        } else {
          console.error(
            'Error: "groupcreation" property is undefined in the response data'
          );
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleChange = (event) => {
    const identifier = event.target.name;
    console.log("Selected groupId:", identifier);
    setSelectedId(event.target.checked ? identifier : "");
  };

  const confirmDelete = async () => {
    try {
      const url = `${BASE_URL}${RESERVATION_GROUP}/${selectedId}`;
      await axios.delete(url);

      const updatedData = data.filter((item) => item.id !== selectedId);
      setData(updatedData);
      toast.success("Selected row deleted successfully");
    } catch (error) {
      console.error("Error deleting row:", error);
      toast.error("Error deleting row. Please try again.");
    } finally {
      setSelectedId("");
      setShowConfirmation(false);
    }
  };

  const handleDelete = () => {
    setShowConfirmation(true);
  };

  const handleDetails = (id) => {
    // Navigate to the managereservationgroups page with the specific id
    navigate(`/managereservationgroups/${id}`);
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevents the default form submission
    handleDelete();
  };

  const cancelDelete = () => {
    setShowConfirmation(false);
  };

  return (
    <>
      <ToastContainer />
      <Header className="header"></Header>
      <NaviBar></NaviBar>
      <Row>
        <Col sm={2} />
        <Col sm={10} className="form-container">
          <h6 className="title">
            Reservation Group List
            <Form onSubmit={handleSubmit}>
              <Button type="submit" onClick={handleDelete}>
                Delete
              </Button>
            </Form>
          </h6>
          <div
            className="table-custom"
            style={{ maxHeight: "400px", overflowY: "auto" }}
          >
            <Table striped bordered hover>
              {/* ... (table headers) */}
              <tbody>
                <tr>
                  <th></th>
                  <th>GroupId</th>
                  <th>GroupName</th>
                </tr>
              </tbody>
              <tbody>
                {data.map((item) => (
                  <tr key={item.groupId}>
                    <td>
                      <Form.Check
                        type="checkbox"
                        name={item.id}
                        onChange={handleChange}
                      />
                      <Dropdown>
                        <Dropdown.Toggle variant="secondary" id={item.id}>
                          <div className="three-dots">&#x022EE;</div>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item>Edit</Dropdown.Item>

                          <Dropdown.Item onClick={() => handleDetails(item.id)}>
                            Details
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                    <td>{item.groupId}</td>
                    <td>{item.groupName}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          <Modal show={showConfirmation} onHide={cancelDelete}>
            <Modal.Header closeButton>
              <Modal.Title>Confirm Deletion</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you sure you want to delete this item?</Modal.Body>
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

export default ReservationGroupList;
