const initialState = {
  loading: false,
  createReservationItem: [],
  createError: null,
  createTimeSlots: [],
  timeSlotError: null,

  /*new part */
  editReservationItem: [],
  deleteReservationItem: [],
  fetchReservationItem: [],
  fetchReservationItemId: [],
  editReservationItemFlag: false,
  checkDuplicate: false,
  editError: null,
  deleteError: null,
  getError: null,
  getByIdError: null,
  /*new part */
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

/*New edited part */

export const editReservationItemReducer = (
  state = {
    loading: initialState.loading,
    editReservationItem: initialState.editReservationItem,
    editError: initialState.editError,
  },
  action
) => {
  switch (action.type) {
    case "EDIT_RESERVATION_ITEM_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "EDIT_RESERVATION_ITEM_SUCCESS":
      return {
        ...state,
        loading: false,
        editReservationItem: action.payload,
      };
    case "EDIT_RESERVATION_ITEM_FAILURE":
      return {
        ...state,
        loading: false,
        editError: action.error,
      };
    default:
      return state;
  }
};

export const editReservationItemFlagReducer = (
  state = initialState.editReservationItemFlag,
  action
) => {
  switch (action.type) {
    case "EDIT_RESERVATION_ITEM_FLAG":
      return { ...state, editReservationItemFlag: true };
    case "DETAIL_RESERVATION_ITEM_FLAG":
      return { ...state, editReservationItemFlag: false };
    default:
      return state;
  }
};

export const deleteReservationItemReducer = (
  state = {
    loading: initialState.loading,
    deleteReservationItem: initialState.deleteReservationItem,
    deleteError: initialState.deleteError,
  },
  action
) => {
  switch (action.type) {
    case "DELETE_RESERVATION_ITEM_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "DELETE_RESERVATION_ITEM_SUCCESS":
      return {
        ...state,
        loading: false,
        deleteReservationItem: action.payload,
      };
    case "DELETE_RESERVATION_ITEM_FAILURE":
      return {
        ...state,
        loading: false,
        deleteError: action.error,
      };
    default:
      return state;
  }
};

export const getReservationItemReducer = (
  state = {
    loading: initialState.loading,
    fetchReservationItem: initialState.fetchReservationItem,
    getError: initialState.getError,
  },
  action
) => {
  switch (action.type) {
    case "GET_RESERVATION_ITEM_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "GET_RESERVATION_ITEM_SUCCESS":
      return {
        ...state,
        loading: false,
        fetchReservationItem: action.payload,
      };
    case "GET_RESERVATION_ITEM_FAILURE":
      return {
        ...state,
        loading: false,
        getError: action.error,
      };
    default:
      return state;
  }
};

export const getReservationItemByIdReducer = (
  state = {
    loading: initialState.loading,
    fetchReservationItemId: initialState.fetchReservationItemId,
    getError: initialState.getError,
  },
  action
) => {
  switch (action.type) {
    case "GET_RESERVATION_ITEM_REQUEST_BY_ID":
      return {
        ...state,
        loading: true,
      };
    case "GET_RESERVATION_ITEM_SUCCESS_BY_ID":
      return {
        ...state,
        loading: false,
        fetchReservationItemId: action.payload,
      };
    case "GET_RESERVATION_ITEM_FAILURE_BY_ID":
      return {
        ...state,
        loading: false,
        getByIdError: action.error,
      };
    case "GET_RESERVATION_ITEM_FAILURE_BY_ID_ITEM_NAME":
      return {
        ...state,
        loading: false,
        fetchReservationItemId: action.payload,
      };
    default:
      return state;
  }
};

export const checkForDuplicatesReducer = (
  state = {checkDuplicate:initialState.checkDuplicate},
  action
) => {
  switch (action.type) {
    case "CHECK_DUPLICATE_RESERVATION_ITEM_ID":
      return { ...state, checkDuplicate: action.payload };
    case "CHECK_DUPLICATE_RESERVATION_ITEM_ID_FAILURE":
      return { ...state, checkDuplicate: true };
    default:
      return state;
  }
};


/*New edited part */