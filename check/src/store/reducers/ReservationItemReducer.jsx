const initialState = {
  loading: false,
  createReservationGroup: [],
  createError: null,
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