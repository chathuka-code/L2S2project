const initialState = {
  loading: false,
  createReservationGroup: [],
  editReservationGroup: [],
  deleteReservationGroup: [],
  fetchReservationGroup: [],
  fetchReservationGroupId: [],
  editReservationGroupFlag: false,
  checkDuplicate: false,
  fetchReservationItemByGroupFlag: false,
  createError: null,
  editError: null,
  deleteError: null,
  getError: null,
  getByIdError: null,
};

export const createReservationGroupReducer = (
  state = {
    loading: initialState.loading,
    createReservationGroup: initialState.createReservationGroup,
    createError: initialState.createError,
  },
  action
) => {
  switch (action.type) {
    case "CREATE_RESERVATION_GROUP_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "CREATE_RESERVATION_GROUP_SUCCESS":
      return {
        ...state,
        loading: false,
        createReservationGroup: action.payload,
      };
    case "CREATE_RESERVATION_GROUP_FAILURE":
      return {
        ...state,
        loading: false,
        createError: action.error,
      };
    default:
      return state;
  }
};

export const editReservationGroupReducer = (
  state = {
    loading: initialState.loading,
    editReservationGroup: initialState.editReservationGroup,
    editError: initialState.editError,
  },
  action
) => {
  switch (action.type) {
    case "EDIT_RESERVATION_GROUP_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "EDIT_RESERVATION_GROUP_SUCCESS":
      return {
        ...state,
        loading: false,
        editReservationGroup: action.payload,
      };
    case "EDIT_RESERVATION_GROUP_FAILURE":
      return {
        ...state,
        loading: false,
        editError: action.error,
      };
    default:
      return state;
  }
};

export const editReservationGroupFlagReducer = (
  state = initialState.editReservationGroupFlag,
  action
) => {
  switch (action.type) {
    case "EDIT_RESERVATION_GROUP_FLAG":
      return { ...state, editReservationGroupFlag: true };
    case "DETAIL_RESERVATION_GROUP_FLAG":
      return { ...state, editReservationGroupFlag: false };
    default:
      return state;
  }
};
export const deleteReservationGroupReducer = (
  state = {
    loading: initialState.loading,
    deleteReservationGroup: initialState.deleteReservationGroup,
    deleteError: initialState.deleteError,
  },
  action
) => {
  switch (action.type) {
    case "DELETE_RESERVATION_GROUP_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "DELETE_RESERVATION_GROUP_SUCCESS":
      return {
        ...state,
        loading: false,
        deleteReservationGroup: action.payload,
      };
    case "DELETE_RESERVATION_GROUP_FAILURE":
      return {
        ...state,
        loading: false,
        deleteError: action.error,
      };
    default:
      return state;
  }
};

export const getReservationGroupReducer = (
  state = {
    loading: initialState.loading,
    fetchReservationGroup: initialState.fetchReservationGroup,
    getError: initialState.getError,
  },
  action
) => {
  switch (action.type) {
    case "GET_RESERVATION_GROUP_REQUEST":
      return {
        ...state,
        loading: true,
      };
    case "GET_RESERVATION_GROUP_SUCCESS":
      return {
        ...state,
        loading: false,
        fetchReservationGroup: action.payload,
      };
    case "GET_RESERVATION_GROUP_FAILURE":
      return {
        ...state,
        loading: false,
        getError: action.error,
      };
    default:
      return state;
  }
};

export const getReservationGroupByIdReducer = (
  state = {
    loading: initialState.loading,
    fetchReservationGroupId: initialState.fetchReservationGroupId,
    getError: initialState.getError,
  },
  action
) => {
  switch (action.type) {
    case "GET_RESERVATION_GROUP_REQUEST_BY_ID":
      return {
        ...state,
        loading: true,
      };
    case "GET_RESERVATION_GROUP_SUCCESS_BY_ID":
      return {
        ...state,
        loading: false,
        fetchReservationGroupId: action.payload,
      };
    case "GET_RESERVATION_GROUP_FAILURE_BY_ID":
      return {
        ...state,
        loading: false,
        getByIdError: action.error,
      };
    case "GET_RESERVATION_GROUP_FAILURE_BY_ID_GROUP_NAME":
      return {
        ...state,
        loading: false,
        fetchReservationGroupId: action.payload,
      };
    default:
      return state;
  }
};

export const checkForDuplicatesReducer = (
  state = { checkDuplicate: initialState.checkDuplicate },
  action
) => {
  switch (action.type) {
    case "CHECK_DUPLICATE_RESERVATION_GROUP_ID":
      return { ...state, checkDuplicate: action.payload };
    case "CHECK_DUPLICATE_RESERVATION_GROUP_ID_FAILURE":
      return { ...state, checkDuplicate: true };
    default:
      return state;
  }
};

export const fetchReservationItemByGroupReducer = (
  state = { fetchReservationItemByGroupFlag: initialState.fetchReservationItemByGroupFlag },
  action
) => {
  switch (action.type) {
    case "CHECK_FOR_RESERVATION_ITEM_BY_GROUP_ID":
      return { ...state, fetchReservationItemByGroupFlag: action.payload };
    case "CHECK_FOR_RESERVATION_ITEM_BY_GROUP_ID_FAILURE":
      return { ...state, fetchReservationItemByGroupFlag: true };
    default:
      return state;
  }
};
