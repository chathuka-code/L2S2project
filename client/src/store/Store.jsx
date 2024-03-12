import { createStore, combineReducers, applyMiddleware } from "redux";
import {thunk} from "redux-thunk";
import {
  createReservationGroupReducer,
  editReservationGroupReducer,
  deleteReservationGroupReducer,
  getReservationGroupReducer,
  getReservationGroupByIdReducer,
  editReservationGroupFlagReducer,
  checkForDuplicatesReducer,
  
} from "./reducers/ReservationGroupReducer";
import {
  createReservationItemReducer,
  createTimeSlotReducer,
  /**new part */
  editReservationItemReducer,
  deleteReservationItemReducer,
  getReservationItemReducer,
  getReservationItemByIdReducer,
  editReservationItemFlagReducer,
  // checkForDuplicatesReducer,
  /**new part */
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
    
    editReservationItem: editReservationItemReducer,
    deleteReservationItem: deleteReservationItemReducer,
    getReservationItem: getReservationItemReducer,
    getReservationItemById: getReservationItemByIdReducer,
    editReservationItemFlag: editReservationItemFlagReducer,
    checkForDuplicates: checkForDuplicatesReducer,
});

export const store = createStore(rootReducer, applyMiddleware(...middleware));


