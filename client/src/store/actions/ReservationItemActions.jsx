import axios from "axios";
import { RESERVATION_ITEM } from "../../utils/Constants.js";
import { TIME_SLOT } from "../../utils/Constants.js";

const BASE_URL = process.env.REACT_APP_BASE_URL;

export const createReservationItem = (data) => async (dispatch) => {
    try {
      dispatch({ type: "CREATE_RESERVATION_ITEM_REQUEST" });
  
      const response = await axios.post(`${BASE_URL}${RESERVATION_ITEM}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (response.status === 201) {
        dispatch({
          type: "CREATE_RESERVATION_ITEM_SUCCESS",
          payload: response.data,
        });
      }
    } catch (error) {
      dispatch({
        type: "CREATE_RESERVATION_ITEM_FAILURE",
        payload: error.message || "An error occurred",
      });
    }
  };

  export const createTimeSlots = (data) => async (dispatch) => {
    try {
      dispatch({ type: "CREATE_TIME_SLOT_REQUEST" });
  
      const response = await axios.post(`${BASE_URL}${TIME_SLOT}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (response.status === 201) {
        dispatch({
          type: "CREATE_TIME_SLOT_SUCCESS",
          payload: response.data,
        });
      }
    } catch (error) {
      dispatch({
        type: "CREATE_TIME_SLOT_FAILURE",
        payload: error.message || "An error occurred",
      });
    }
  };

  export const checkForDuplicate = (id) => async (dispatch) => {
    try {
      const response = await axios.get(
        `${BASE_URL}${RESERVATION_ITEM}?itemId=${id}`
      );
      console.log("response", response.data.length);
      if (response.status === 200){
      dispatch({
        type: "CHECK_DUPLICATE_RESERVATION_ITEM_ID",
        payload: response.data.length > 0,
      });}
    } catch (error) {
      dispatch({
        type: "CHECK_DUPLICATE_RESERVATION_ITEM_ID_FAILURE",
        payload: error.message || "An error occurred",
      });
    }
  };

  