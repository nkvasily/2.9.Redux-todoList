import * as types from './uiTypes';

const initialState = {
	globalLoading: false,
	operationError: null,
	editingId: null,
};

const uiReducer = (state = initialState, action) => {
	switch (action.type) {
		case types.SET_LOADING:
			return { ...state, globalLoading: action.payload };

		case types.SET_OPERATION_ERROR:
			return { ...state, operationError: action.payload };

		case types.CLEAR_OPERATION_ERROR:
			return { ...state, operationError: null };

		case types.SET_EDITING_ID:
			return { ...state, editingId: action.payload };

		case types.CLEAR_EDITING_ID:
			return { ...state, editingId: null };

		default:
			return state;
	}
};

export default uiReducer;
