const initialState = {
    loading: false,
    createReservationGroup: [],
    editReservationGroup: [],
    deleteReservationGroup: [],
    getReservationGroup: [],
    createError: null,
    editError: null,
    deleteError: null,
    getError: null,
    };

export const createReservationGroupReducer = (state = initialState, action) => {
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
    
export const editReservationGroupReducer = (state = initialState, action) => {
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

export const deleteReservationGroupReducer = (state = initialState, action) => {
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

export const getReservationGroupReducer = (state = initialState, action) => {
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
                getReservationGroup: action.payload,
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