const initialState = {
  loading: false,
  createReservationItem: [],
  createError: null,
  createTimeSlots: [],
  timeSlotError: null,
};

export const createReservationItemReducer = (
  state = {
    loading: initialState.loading,
    createReservationItem: initialState.createReservationItem,
    createError: initialState.createError,
  },
  action
) => {
  switch (action.type) {
    case "CREATE_RESERVATION_ITEM_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "CREATE_RESERVATION_ITEM_SUCCESS":
      return {
        ...state,
        loading: false,
        createReservationItem: action.payload,
      };
    case "CREATE_RESERVATION_ITEM_FAILURE":
      return {
        ...state,
        loading: false,
        createError: action.error,
      };
    default:
      return state;
  }
};

export const createTimeSlotReducer = (
  state = {
    loading: initialState.loading,
    createTimeSlots: initialState.createTimeSlots,
    timeSlotError: initialState.timeSlotError,
  },
  action
) => {
  switch (action.type) {
    case "CREATE_RESERVATION_ITEM_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "CREATE_RESERVATION_ITEM_SUCCESS":
      return {
        ...state,
        loading: false,
        createReservationItem: action.payload,
      };
    case "CREATE_RESERVATION_ITEM_FAILURE":
      return {
        ...state,
        loading: false,
        timeSlotError: action.error,
      };
    default:
      return state;
  }
};
