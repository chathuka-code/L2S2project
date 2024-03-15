import Header from "../components/Header";
import NaviBar from "../components/NaviBar";
import FormButton from "../components/FormButton";
import { Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import { Form } from "react-bootstrap";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { fetchReservationGroups } from "../store/actions/ReservationGroupActions";
import { createReservationItem } from "../store/actions/ReservationItemActions";
import { createTimeSlots } from "../store/actions/ReservationItemActions";
import { checkForDuplicate } from "../store/actions/ReservationItemActions";

const CreateReservationItem = () => {
  const dispatch = useDispatch();
  const fetchReservationGroupDataForTheForm = useSelector(
    (state) => state.getReservationGroup.fetchReservationGroup
  );
  const itemIdForTheTimeSlots = useSelector(
    (state) => state.createReservationItem.createReservationItem.id
  );
  const isDuplicated = useSelector(
    (state) => state.checkForDuplicatesItem.checkDuplicate
  );
  const [itemName, setItemName] = useState("");
  const [itemId, setItemId] = useState("");
  const [timeSlotType, setTimeSlotType] = useState("");
  const [noOfSlots, setNoOfSlots] = useState("");
  const [slotDurationType, setSlotDurationType] = useState("");

  const [noOfReservations, setNoOfReservations] = useState("");
  const [capacity, setCapacity] = useState("");
  const [reservationGroup, setReservationGroup] = useState("");
  const [isFlexible, setIsFlexible] = useState(true);
  const [isNoOfSlots, setIsNoOfSlots] = useState(true);
  const [isCustomized, setIsCustomized] = useState(false);
  const [isDurationPerSlot, setIsDurationPerSlot] = useState(true);
  const [buttonFlag, setButtonFlag] = useState(false);

  const [duration, setDuration] = useState("");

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
      setInputValues([]);
    }
  }, [dispatch, itemIdForTheTimeSlots]);

  useEffect(() => {
    if (isDuplicated) {
      console.error("Reservation group Id already exists");
      setButtonFlag(true);
    } else {
      setButtonFlag(false);
    }
  }, [isDuplicated]);

  //time slot value management
  const addDurationToStartTime = (startTime, duration) => {
    const [startHours, startMinutes] = startTime.split(":").map(Number);
    const [durationHours, durationMinutes] = duration.split(":").map(Number);

    const totalHours = startHours + durationHours;
    const totalMinutes = startMinutes + durationMinutes;

    //handle overflow: if totalMinutes exceed 59, increment totalHours
    const adjustedHours = totalHours + Math.floor(totalMinutes / 60);
    const adjustedMinutes = totalMinutes % 60;

    return `${adjustedHours < 10 ? "0" : ""}${adjustedHours}:${
      adjustedMinutes < 10 ? "0" : ""
    }${adjustedMinutes}`;
  };

  //after submission reset the form
  const setToInitialState = () => {
    setItemName("");
    setItemId("");
    setTimeSlotType("");
    setNoOfSlots("");
    setSlotDurationType("");
    setDuration("");
    setNoOfReservations("");
    setCapacity("");
    setReservationGroup("");
    setIsFlexible(true);
    setIsNoOfSlots(true);
    setIsCustomized(false);
    setIsDurationPerSlot(true);
  };

  //to handle the values of the time slots
  const handleInputChange = (e) => {
    const numberOfObjects = parseInt(e, 10);
    const newArray = Array.from({ length: numberOfObjects }, () => ({
      startTime: "",
      endTime: "",
      itemId: itemIdForTheTimeSlots,
    }));
    setInputValues(newArray);
  };

  //to handle the selection of the reservation group from the dropdown
  const handleSelectChange = (e) => {
    setReservationGroup(e.target.value);
  };

  //to handle the submit request
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      itemId: itemId.toString(),
      itemName: itemName,
      timeSlotType: timeSlotType,
      noOfSlots: parseInt(noOfSlots, 10),
      slotDurationType: slotDurationType,
      duration: parseInt(duration, 10),
      noOfReservations: noOfReservations,
      capacity: capacity,
      reservationGroup: reservationGroup,
    };

    const isValidInput = inputValues.every((value) => {
      //Check if startTime and endTime exist and are not null or empty
      return (
        value &&
        value.startTime !== null &&
        value.startTime.trim() !== "" &&
        value.endTime !== null &&
        value.endTime.trim() !== ""
      );
    });

    //Check if all required fields are filled in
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
        } else if (isCustomized && noOfSlots && isValidInput) {
          dispatch(createReservationItem(data));
          toast.success("Reservation Item created successfully");
          setToInitialState();
        } else if (duration && isValidInput) {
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
              <Form>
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
                <Form.Label className="d-inline-block mr-2">
                  Item ID:
                </Form.Label>
                <Form.Control
                  type="text"
                  className={`textField custom-textfield ${
                    isDuplicated ? "error-textfield" : ""
                  }`}
                  value={itemId}
                  maxLength={8}
                  onChange={(e) => {
                    setItemId(e.target.value);
                    dispatch(checkForDuplicate(e.target.value));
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
                        setDuration("");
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
                        setDuration(e.target.checked ? "" : duration);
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
                  type="number"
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
                  value={duration}
                  placeholder="HH:MM"
                  onChange={(e) => {
                    setDuration(e.target.value);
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
                  onChange={(e) => {
                    const inputValue = e.target.value;
                    // Regex pattern to match positive numbers including zero and asterisk
                    const regex = /^[0-9*]*$/;

                    // Check if the input matches the pattern
                    if (regex.test(inputValue)) {
                      if (inputValue === "*" || inputValue === "") {
                        setNoOfReservations(inputValue);
                      } else if (!isNaN(inputValue)) {
                        setNoOfReservations(parseInt(inputValue, 10));
                      } else {
                        setNoOfReservations("");
                      }
                    } else {
                      setNoOfReservations("");
                    }
                  }}
                />
                <Form.Label className="d-inline-block mr-2">
                  Capacity:
                </Form.Label>
                <Form.Control
                  type="text"
                  value={capacity}
                  onChange={(e) => {
                    const inputValue = e.target.value;
                    // Regex pattern to match positive numbers including zero
                    const regex = /^(-|[0-9]+)$/;

                    // Check if the input matches the pattern
                    if (regex.test(inputValue)) {
                      if (inputValue === "-" || inputValue === "") {
                        setCapacity(inputValue);
                      } else {
                        setCapacity(parseInt(inputValue, 10));
                      }
                    } else {
                      setCapacity("");
                    }
                  }}
                />
                <FormButton
                  type="submit"
                  text="Submit"
                  className="button-style"
                  onClick={handleSubmit}
                  disabled={buttonFlag}
                />
                {isDuplicated && (
                  <div className="error-message">Error: ID already exists</div>
                )}
              </Form>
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
                        //update endTime using addDurationToStartTime function
                        !isCustomized &&
                          (newValues[index].endTime = addDurationToStartTime(
                            e.target.value,
                            duration
                          ));
                        setInputValues(newValues);
                      }}
                      className="mr-2"
                    />
                    <span className="align-self-center">TO</span>
                    <Form.Control
                      type="time"
                      value={
                        !isCustomized
                          ? addDurationToStartTime(value.startTime, duration)
                          : value.endTime || "" //display the customized value if provided
                      }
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
