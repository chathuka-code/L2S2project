import React, { useEffect, useState } from "react";
import TextField from "../components/TextField";
import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import { useNavigate } from "react-router-dom";
import { Row, Col, Button, Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import { Form } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchReservationGroupsById } from "../store/actions/ReservationGroupActions";
import { editReservationGroup } from "../store/actions/ReservationGroupActions";
import { handleEdit } from "../store/actions/ReservationGroupActions";
import { deleteReservationGroup } from "../store/actions/ReservationGroupActions";
import { fetchReservationGroups } from "../store/actions/ReservationGroupActions";
import { fetchReservationItemByGroupId } from "../store/actions/ReservationGroupActions";

const ManageReservationGroups = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const [showConfirmation, setShowConfirmation] = useState(false);
  const navigate = useNavigate();
  const [itemsExist, setItemsExist] = useState(false);
  const fetchReservationGroupData = useSelector(
    (state) => state.getReservationGroupById.fetchReservationGroupId
  );
  const editFlagData = useSelector(
    (state) => state.editReservationGroupFlag.editReservationGroupFlag
  );
  const [searchTerm, setSearchTerm] = useState("");
  const dataForSearch = useSelector(
    (state) => state.getReservationGroup.fetchReservationGroup
  );
  const fetchReservationItemByGroupData = useSelector(
    (state) => state.fetchReservationItemByGroup.fetchReservationItemByGroupFlag
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id) {
          dispatch(fetchReservationGroupsById(id));
          dispatch(fetchReservationItemByGroupId(id));
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [id, dispatch]);

  useEffect(() => {
    if (fetchReservationItemByGroupData) {
      console.log(
        "fetchReservationItemByGroupData",
        fetchReservationItemByGroupData
      );
      setItemsExist(fetchReservationItemByGroupData);
    } else {
      setItemsExist(fetchReservationItemByGroupData);
    }
  }, [fetchReservationItemByGroupData]);

  const handleEditEvent = () => {
    dispatch(handleEdit());
  };

  const handleSaveEvent = async () => {
    try {
      if (id) {
        dispatch(editReservationGroup(id, fetchReservationGroupData));
        dispatch({ type: "DETAIL_RESERVATION_GROUP_FLAG" });
        toast.success("Data saved successfully");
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
        if (!itemsExist) {
          dispatch(deleteReservationGroup(id));
          toast.success("Data deleted successfully");
        } else {
          toast.error("Cannot delete group with items");
        }
      } else {
        toast.error("Cannot delete. ID is undefined.");
      }
    } catch (error) {
      console.error("Error deleting data:", error);
      toast.error("Error deleting data. Please try again.");
    } finally {
      setShowConfirmation(false);
    }
  };

  const handleDelete = () => {
    setShowConfirmation(true);
  };

  const cancelDelete = () => {
    setShowConfirmation(false);
  };

  const handleAddEvent = () => {
    navigate(`/createReservationGroup`);
  };
  const handleSearch = () => {
    dispatch(fetchReservationGroups());

    try {
      const result = dataForSearch.find((item) => item.groupId === searchTerm);

      navigate(`/managereservationgroups/${result.id}`);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <>
      <Header className="header"></Header>
      <Row>
        <NaviBar></NaviBar>
        <Col sm={2} />
        <Col sm={10}>
          <input
            type="text"
            placeholder="Search by GroupId"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
          <div className="form-container">
            <h6 className="title">
              Manage Reservation Group
              <Button onClick={handleDelete}>Delete</Button>{" "}
              <Button onClick={handleAddEvent}>Add</Button>{" "}
              <Button onClick={handleEditEvent}>Edit</Button>{" "}
              <Button onClick={handleSaveEvent}>Save</Button>
            </h6>

            <Form className="myForm ">
              <TextField
                className="textField custom-textfield"
                value={fetchReservationGroupData.groupId}
                label="GroupId"
                disabled
              />
              <TextField
                className="textField custom-textfield"
                value={fetchReservationGroupData.groupName}
                label="GroupName"
                disabled={!editFlagData}
                onChange={(e) => {
                  dispatch({
                    type: "GET_RESERVATION_GROUP_SUCCESS_BY_ID",
                    payload: {
                      ...fetchReservationGroupData,
                      groupName: e.target.value,
                    },
                  });
                }}
              />
            </Form>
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
export default ManageReservationGroups;
