import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import {
  createReservationGroupReducer,
  editReservationGroupReducer,
  deleteReservationGroupReducer,
  getReservationGroupReducer,
} from "./reducers/ReservationGroupReducer";

const middleware = [thunk];

const rootReducer = combineReducers({
    createReservationGroup: createReservationGroupReducer,
    editReservationGroup: editReservationGroupReducer,
    deleteReservationGroup: deleteReservationGroupReducer,
    getReservationGroup: getReservationGroupReducer,
});

const store = createStore(rootReducer, applyMiddleware(...middleware));

export default store;
