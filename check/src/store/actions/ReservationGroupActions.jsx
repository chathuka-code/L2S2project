import axios from "axios";
import { RESERVATION_GROUP } from "../utils/constants.js";
const BASE_URL = "http://localhost:3001";

export const createReservationGroup = async (data) => async (dispatch) => {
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
    dispatch({ type: "CREATE_RESERVATION_GROUP_FAILURE", payload: error });
  }
};

export const editReservationGroup = async (id, data) => async (dispatch) => {
  try {
    dispatch({ type: "EDIT_RESERVATION_GROUP_REQUEST" });
    const response = await axios.put(
      `${BASE_URL}${RESERVATION_GROUP}/${id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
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

export const deleteReservationGroup = async (id) => async (dispatch) => {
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

export const fetchReservationGroups = async () => async (dispatch) => {
  try {
    dispatch({ type: "FETCH_RESERVATION_GROUP_REQUEST" });
    const response = await axios.get(`${BASE_URL}${RESERVATION_GROUP}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      dispatch({
        type: "FETCH_RESERVATION_GROUP_SUCCESS",
        payload: response.data,
      });
    }
  } catch (error) {
    dispatch({ type: "FETCH_RESERVATION_GROUP_FAILURE", payload: error });
  }
};
