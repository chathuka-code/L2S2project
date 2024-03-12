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

  /*New edited part */

  export const handleDetails = () => (dispatch) => {
    dispatch({ type: "DETAIL_RESERVATION_ITEM_FLAG" });
  };
  
  export const handleEdit = () => (dispatch) => {
    dispatch({ type: "EDIT_RESERVATION_ITEM_FLAG" });
  };


  export const editReservationItem = (id, data) => async (dispatch) => {
    try {
      dispatch({ type: "EDIT_RESERVATION_ITEM_REQUEST" });
      const url = `${BASE_URL}${RESERVATION_ITEM}/${id}`;
  
      const response = await axios.put(url, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.status === 200) {
        dispatch({
          type: "EDIT_RESERVATION_ITEM_SUCCESS",
          payload: response.data,
        });
      }
    } catch (error) {
      dispatch({ type: "EDIT_RESERVATION_ITEM_FAILURE", payload: error });
    }
  };

  export const deleteReservationItem = (id) => async (dispatch) => {
    try {
      dispatch({ type: "DELETE_RESERVATION_ITEM_REQUEST" });
      const response = await axios.delete(
        `${BASE_URL}${RESERVATION_ITEM}/${id}`
      );
      if (response.status === 200) {
        dispatch({
          type: "DELETE_RESERVATION_ITEM_SUCCESS",
          payload: response.data,
        });
      }
    } catch (error) {
      dispatch({ type: "DELETE_RESERVATION_ITEM_FAILURE", payload: error });
    }
  };

  export const fetchReservationItems = () => async (dispatch) => {
    try {
      dispatch({ type: "GET_RESERVATION_ITEM_REQUEST" });
      const response = await axios.get(`${BASE_URL}${RESERVATION_ITEM}`, {
        headers: { "Content-Type": "application/json" },
      });
      if (response.status === 200) {
        dispatch({
          type: "GET_RESERVATION_ITEM_SUCCESS",
          payload: response.data,
        });
      }
    } catch (error) {
      dispatch({
        type: "GET_RESERVATION_ITEM_FAILURE",
        payload: error.message || "An error occurred",
      });
    }
  };

  export const fetchReservationItemsById = (id) => async (dispatch) => {
    try {
      dispatch({ type: "GET_RESERVATION_ITEM_REQUEST_BY_ID" });
      const response = await axios.get(`${BASE_URL}${RESERVATION_ITEM}/${id}`, {
        headers: { "Content-Type": "application/json" },
      });
      if (response.status === 200) {
        dispatch({
          type: "GET_RESERVATION_ITEM_SUCCESS_BY_ID",
          payload: response.data,
        });
      }
    } catch (error) {
      dispatch({
        type: "GET_RESERVATION_ITEM_FAILURE_BY_ID",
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

   /*New edited part */