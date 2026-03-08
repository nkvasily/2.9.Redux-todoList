import * as types from './uiTypes';

export const setLoading = (isLoading) => ({
	type: types.SET_LOADING,
	payload: isLoading,
});

export const setOperationError = (error) => ({
	type: types.SET_OPERATION_ERROR,
	payload: error,
});

export const clearOperationError = () => ({
	type: types.CLEAR_OPERATION_ERROR,
});

export const setEditingId = (id) => ({
	type: types.SET_EDITING_ID,
	payload: id,
});

export const clearEditingId = () => ({
	type: types.CLEAR_EDITING_ID,
});

// Thunk для автоочистки ошибки
export const setOperationErrorWithTimeout = (error) => (dispatch) => {
	dispatch(setOperationError(error));
	setTimeout(() => dispatch(clearOperationError()), 3000);
};
