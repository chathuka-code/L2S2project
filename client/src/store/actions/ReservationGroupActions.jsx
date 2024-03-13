import axios from "axios";
import { RESERVATION_GROUP } from "../../utils/Constants.js";
import { RESERVATION_ITEM } from "../../utils/Constants.js";

const BASE_URL = process.env.REACT_APP_BASE_URL;

export const createReservationGroup = (data) => async (dispatch) => {
  try {
    dispatch({ type: "CREATE_RESERVATION_GROUP_REQUEST" });

    const response = await axios.post(`${BASE_URL}${RESERVATION_GROUP}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 201) {
      dispatch({
        type: "CREATE_RESERVATION_GROUP_SUCCESS",
        payload: response.data,
      });
    }
  } catch (error) {
    dispatch({
      type: "CREATE_RESERVATION_GROUP_FAILURE",
      payload: error.message || "An error occurred",
    });
  }
};
export const handleDetails = () => (dispatch) => {
  dispatch({ type: "DETAIL_RESERVATION_GROUP_FLAG" });
};

export const handleEdit = () => (dispatch) => {
  dispatch({ type: "EDIT_RESERVATION_GROUP_FLAG" });
};

export const editReservationGroup = (id, data) => async (dispatch) => {
  try {
    dispatch({ type: "EDIT_RESERVATION_GROUP_REQUEST" });
    const url = `${BASE_URL}${RESERVATION_GROUP}/${id}`;

    const response = await axios.put(url, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.status === 200) {
      dispatch({
        type: "EDIT_RESERVATION_GROUP_SUCCESS",
        payload: response.data,
      });
    }
  } catch (error) {
    dispatch({ type: "EDIT_RESERVATION_GROUP_FAILURE", payload: error });
  }
};

export const deleteReservationGroup = (id) => async (dispatch) => {
  try {
    dispatch({ type: "DELETE_RESERVATION_GROUP_REQUEST" });
    const response = await axios.delete(
      `${BASE_URL}${RESERVATION_GROUP}/${id}`
    );
    if (response.status === 200) {
      dispatch({
        type: "DELETE_RESERVATION_GROUP_SUCCESS",
        payload: response.data,
      });
    }
  } catch (error) {
    dispatch({ type: "DELETE_RESERVATION_GROUP_FAILURE", payload: error });
  }
};

export const fetchReservationGroups = () => async (dispatch) => {
  try {
    dispatch({ type: "GET_RESERVATION_GROUP_REQUEST" });
    const response = await axios.get(`${BASE_URL}${RESERVATION_GROUP}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      dispatch({
        type: "GET_RESERVATION_GROUP_SUCCESS",
        payload: response.data,
      });
    }
  } catch (error) {
    dispatch({
      type: "GET_RESERVATION_GROUP_FAILURE",
      payload: error.message || "An error occurred",
    });
  }
};

export const fetchReservationGroupsById = (id) => async (dispatch) => {
  try {
    dispatch({ type: "GET_RESERVATION_GROUP_REQUEST_BY_ID" });
    const response = await axios.get(`${BASE_URL}${RESERVATION_GROUP}/${id}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      dispatch({
        type: "GET_RESERVATION_GROUP_SUCCESS_BY_ID",
        payload: response.data,
      });
    }
  } catch (error) {
    dispatch({
      type: "GET_RESERVATION_GROUP_FAILURE_BY_ID",
      payload: error.message || "An error occurred",
    });
  }
};

export const checkForDuplicate = (id) => async (dispatch) => {
  try {
    const response = await axios.get(
      `${BASE_URL}${RESERVATION_GROUP}?groupId=${id}`
    );
    console.log("response", response.data.length);
    if (response.status === 200){
    dispatch({
      type: "CHECK_DUPLICATE_RESERVATION_GROUP_ID",
      payload: response.data.length > 0,
    });}
  } catch (error) {
    dispatch({
      type: "CHECK_DUPLICATE_RESERVATION_GROUP_ID_FAILURE",
      payload: error.message || "An error occurred",
    });
  }
};

export const fetchReservationItemByGroupId = (id) => async (dispatch) => {
  try {
    const response = await axios.get(
      `${BASE_URL}${RESERVATION_ITEM}?reservationGroup=${id}`
    );
    console.log("response", response.data.length);
    if (response.status === 200){
    dispatch({
      type: "CHECK_FOR_RESERVATION_ITEM_BY_GROUP_ID",
      payload: response.data.length > 0,
    });}
  } catch (error) {
    dispatch({
      type: "CHECK_FOR_RESERVATION_ITEM_BY_GROUP_ID_FAILURE",
      payload: error.message || "An error occurred",
    });
  }
};
