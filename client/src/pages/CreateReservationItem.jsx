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
import { fetchReservationGroups } from "../store/actions/ReservationGroupActions";
import { createReservationItem } from "../store/actions/ReservationItemActions";
import { createTimeSlots } from "../store/actions/ReservationItemActions";

const CreateReservationItem = () => {
  const dispatch = useDispatch();
  const fetchReservationGroupDataForTheForm = useSelector(
    (state) => state.getReservationGroup.fetchReservationGroup
  );
  const itemIdForTheTimeSlots = useSelector(
    (state) => state.createReservationItem.createReservationItem.id
  );
  const [itemName, setItemName] = useState("");
  const [itemId, setItemId] = useState("");
  const [timeSlotType, setTimeSlotType] = useState("");
  const [noOfSlots, setNoOfSlots] = useState("");
  const [slotDurationType, setSlotDurationType] = useState("");
  const [durationPerSlot, setDurationPerSlot] = useState("");
  const [noOfReservations, setNoOfReservations] = useState("");
  const [capacity, setCapacity] = useState("");
  const [reservationGroup, setReservationGroup] = useState("");
  const [isFlexible, setIsFlexible] = useState(true);
  const [isNoOfSlots, setIsNoOfSlots] = useState(true);
  const [isCustomized, setIsCustomized] = useState(false);
  const [isDurationPerSlot, setIsDurationPerSlot] = useState(true);

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [inputValues, setInputValues] = useState([]);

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

  useEffect(() => {
    if (!(itemIdForTheTimeSlots === "")) {
      const data = inputValues.map((value) => ({
        ...value,
        itemId: itemIdForTheTimeSlots,
      }));
      data.forEach((value) => {
        dispatch(createTimeSlots(value));
      });
    }
  }, [dispatch, itemIdForTheTimeSlots]);

  const setToInitialState=()=>{
    setItemName("");
    setItemId("");
    setTimeSlotType("");
    setNoOfSlots("");
    setSlotDurationType("");
    setDurationPerSlot("");
    setNoOfReservations("");
    setCapacity("");
    setReservationGroup("");
    setIsFlexible(true);
    setIsNoOfSlots(true);
    setIsCustomized(false);
    setIsDurationPerSlot(true);

  }
  const handleInputChange = (e) => {
    const numberOfObjects = parseInt(e, 10);
    const newArray = Array.from({ length: numberOfObjects }, () => ({
      startTime: "",
      endTime: "",
      itemId: itemIdForTheTimeSlots,
    }));
    setInputValues(newArray);
  };
  //to handle the submit request
  const handleSelectChange = (e) => {
    setReservationGroup(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      itemId: itemId.toString(),
      itemName: itemName,
      timeSlotType: timeSlotType,
      noOfSlots: parseInt(noOfSlots, 10),
      slotDurationType: slotDurationType,
      durationPerSlot: parseInt(durationPerSlot, 10),
      noOfReservations: parseInt(noOfReservations, 10),
      capacity: parseInt(capacity, 10),
      reservationGroup: reservationGroup,
    };

    try {
      if (
        itemId &&
        itemName &&
        timeSlotType &&
        noOfReservations &&
        capacity &&
        reservationGroup
      ) {
        if (isFlexible) {
          dispatch(createReservationItem(data));
          toast.success("Reservation Item created successfully");
          setToInitialState();
        } else if (isCustomized && noOfSlots) {
          dispatch(createReservationItem(data));
          toast.success("Reservation Item created successfully");
          setToInitialState();
        } else if (durationPerSlot) {
          dispatch(createReservationItem(data));
          toast.success("Reservation Item created successfully");
          setToInitialState();
        } else {
          toast.error("Please fill in the required fields");
        }
      } else {
        toast.error("Please fill in the required fields");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  return (
    <>
      <Header className="header" />
      <NaviBar />

      <Row>
        <Col sm={3} />

        <Col sm={8}>
          <h6 className="title">Create Reservation Item</h6>
          <Tabs
            defaultActiveKey="home"
            id="fill-tab-example"
            className="mb-3 pages-tabs"
            justify
          >
            <Tab eventKey="home" title="Item Basic Info">
              <Form.Group controlId="">
                <Form.Label>Reservation Group:</Form.Label>
                <Form.Control
                  as="select"
                  custom
                  value={reservationGroup}
                  onChange={handleSelectChange}
                >
                  <option value="">Select...</option>
                  {fetchReservationGroupDataForTheForm.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.groupName}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
              <Form.Label className="d-inline-block mr-2">Item ID:</Form.Label>
              <Form.Control
                type="text"
                value={itemId}
                onChange={(e) => {
                  setItemId(e.target.value);
                }}
              />
              <Form.Label className="d-inline-block mr-2">
                Item Name:
              </Form.Label>
              <Form.Control
                type="text"
                onChange={(e) => {
                  setItemName(e.target.value);
                }}
                value={itemName}
              />
              <Form.Group controlId="formRadio">
                <Form.Label className="d-inline-block mr-2">
                  Time Slot Type:
                </Form.Label>
                <div className="form-check form-check-inline">
                  <Form.Check
                    inline
                    type="radio"
                    label="Defined"
                    name="radioOptions"
                    value="Defined"
                    checked={timeSlotType === "Defined"}
                    onChange={(e) => {
                      setTimeSlotType(e.target.value);
                      setIsFlexible(false);
                    }}
                  />
                  <Form.Check
                    inline
                    type="radio"
                    label="Flexible"
                    name="radioOptions"
                    value="Flexible"
                    checked={timeSlotType === "Flexible"}
                    onChange={(e) => {
                      setTimeSlotType(e.target.value);
                      setIsFlexible(true);
                      setNoOfSlots("");
                      setDurationPerSlot("");
                    }}
                  />
                </div>
              </Form.Group>

              <Form.Group controlId="form">
                <Form.Label className="d-inline-block mr-2">
                  Slot Duration type:
                </Form.Label>
                <div className="form-check form-check-inline">
                  <Form.Check
                    inline
                    type="radio"
                    label="Customized"
                    name="radio"
                    value="Customized"
                    disabled={isFlexible}
                    checked={slotDurationType === "Customized"}
                    onChange={(e) => {
                      setSlotDurationType(e.target.value);
                      setIsCustomized(true);
                      setDurationPerSlot(
                        e.target.checked ? "" : durationPerSlot
                      );
                    }}
                  />
                  <Form.Check
                    inline
                    type="radio"
                    label="Fixed"
                    name="radio"
                    value="Fixed"
                    disabled={isFlexible}
                    checked={slotDurationType === "Fixed"}
                    onChange={(e) => {
                      setSlotDurationType(e.target.value);
                      setIsCustomized(false);
                    }}
                  />
                </div>
              </Form.Group>
              <Form.Label className="d-inline-block mr-2">
                No of Slots:
              </Form.Label>
              <Form.Control
                type="text"
                value={noOfSlots}
                onChange={(e) => {
                  setNoOfSlots(e.target.value);
                  setIsNoOfSlots(e.target.value === "");
                  handleInputChange(e.target.value);
                }}
                disabled={isFlexible}
              />
              <Form.Label className="d-inline-block mr-2">
                Duration per Slot:
              </Form.Label>
              <Form.Control
                type="text"
                value={durationPerSlot}
                onChange={(e) => {
                  setDurationPerSlot(e.target.value);
                  setIsDurationPerSlot(e.target.value === "");
                }}
                disabled={isFlexible || isCustomized}
              />
              <Form.Label className="d-inline-block mr-2">
                No of Reservations (per time slot):
              </Form.Label>
              <Form.Control
                type="text"
                value={noOfReservations}
                onChange={(e) => setNoOfReservations(e.target.value)}
              />
              <Form.Label className="d-inline-block mr-2">Capacity:</Form.Label>
              <Form.Control
                type="text"
                onChange={(e) => {
                  setCapacity(e.target.value);
                }}
                value={capacity}
              />
              <FormButton
                type="submit"
                text="Submit"
                className="button-style"
                onClick={handleSubmit}
                disabled={false}
              />
            </Tab>
            <Tab
              eventKey="profile"
              title="Time Slot Settings"
              disabled={
                isCustomized
                  ? isFlexible || isNoOfSlots || !isCustomized
                  : isFlexible ||
                    isNoOfSlots ||
                    isCustomized ||
                    isDurationPerSlot
              }
            >
              {inputValues.map((value, index) => (
                <React.Fragment key={index}>
                  <Form.Group controlId={`form_${index}`} className="d-flex">
                    <Form.Control
                      type="time"
                      onChange={(e) => {
                        const newValues = [...inputValues];
                        newValues[index].startTime = e.target.value;
                        setInputValues(newValues);
                      }}
                      className="mr-2"
                    />
                    <span className="align-self-center">TO</span>
                    <Form.Control
                      type="time"
                      onChange={(e) => {
                        const newValues = [...inputValues];
                        newValues[index].endTime = e.target.value;
                        setInputValues(newValues);
                      }}
                      className="ml-2"
                    />
                  </Form.Group>
                  <br />
                </React.Fragment>
              ))}
            </Tab>
          </Tabs>
        </Col>
      </Row>
    </>
  );
};

export default CreateReservationItem;
