import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import {
  createReservationGroupReducer,
  editReservationGroupReducer,
  deleteReservationGroupReducer,
  getReservationGroupReducer,
  getReservationGroupByIdReducer,
  editReservationGroupFlagReducer,
  checkForDuplicatesReducer,
  fetchReservationItemByGroupReducer,
} from "./reducers/ReservationGroupReducer";
import {
  createReservationItemReducer,
  createTimeSlotReducer,
  checkForDuplicatesItemReducer,
} from "./reducers/ReservationItemReducer";

const middleware = [thunk];

const rootReducer = combineReducers({
  createReservationGroup: createReservationGroupReducer,
  editReservationGroup: editReservationGroupReducer,
  deleteReservationGroup: deleteReservationGroupReducer,
  getReservationGroup: getReservationGroupReducer,
  getReservationGroupById: getReservationGroupByIdReducer,
  editReservationGroupFlag: editReservationGroupFlagReducer,
  checkForDuplicates: checkForDuplicatesReducer,
  createReservationItem: createReservationItemReducer,
  createTimeSlot: createTimeSlotReducer,
  checkForDuplicatesItem: checkForDuplicatesItemReducer,
  fetchReservationItemByGroup: fetchReservationItemByGroupReducer,
});

export const store = createStore(rootReducer, applyMiddleware(...middleware));
