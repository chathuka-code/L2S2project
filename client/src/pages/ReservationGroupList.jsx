import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Table,
  Button,
  Form,
  Dropdown,
  Modal,
} from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import { useDispatch, useSelector } from "react-redux";
import { fetchReservationGroups } from "../store/actions/ReservationGroupActions";
import { deleteReservationGroup } from "../store/actions/ReservationGroupActions";
import { handleEdit } from "../store/actions/ReservationGroupActions";
import { handleDetails } from "../store/actions/ReservationGroupActions";

const ReservationGroupList = () => {
  const [selectedId, setSelectedId] = useState("");
  const navigate = useNavigate();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const dispatch = useDispatch();
  const fetchReservationGroupData = useSelector(
    (state) => state.getReservationGroup.fetchReservationGroup
  );
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(fetchReservationGroups());
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [dispatch]);

  const handleChange = (event) => {
    const identifier = event.target.name;

    setSelectedId(event.target.checked ? identifier : "");
  };

  const filteredData = fetchReservationGroupData.filter(item =>
    item.groupId.toString().includes(searchTerm)
  );

  const confirmDelete = () => {
    try {
      dispatch(deleteReservationGroup(selectedId));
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

  const handleDetailsEvent = (id) => {
    // Navigate to the managereservationgroups page with the specific id
    navigate(`/managereservationgroups/${id}`);
    dispatch(handleDetails());
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevents the default form submission
    handleDelete();
  };

  const cancelDelete = () => {
    setShowConfirmation(false);
  };

  const handleEditEvent = (id) => {
    navigate(`/managereservationgroups/${id}`);
    dispatch(handleEdit());
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <>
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
            <input
              type="text"
              placeholder="Search by GroupId"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            
          </h6>
          <div
            className="table-custom"
            style={{ maxHeight: "400px", overflowY: "auto" }}
          >
            <Table striped bordered hover>
              <tbody>
                <tr>
                  <th></th>
                  <th>GroupId</th>
                  <th>GroupName</th>
                </tr>
              </tbody>
              <tbody>
                {filteredData.map((item) => (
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
                          <Dropdown.Item
                            onClick={() => handleEditEvent(item.id)}
                          >
                            Edit
                          </Dropdown.Item>

                          <Dropdown.Item
                            onClick={() => handleDetailsEvent(item.id)}
                          >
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
