import * as types from './todosTypes';

const initialState = {
	items: [],
	loading: false,
	error: null,
	operationStatus: {
		add: { loading: false, error: null },
		update: { loading: false, error: null },
		delete: { loading: false, error: null },
	},
};

const todosReducer = (state = initialState, action) => {
	switch (action.type) {
		// FETCH TODOS
		case types.FETCH_TODOS_REQUEST:
			return { ...state, loading: true, error: null };

		case types.FETCH_TODOS_SUCCESS:
			return { ...state, loading: false, items: action.payload };

		case types.FETCH_TODOS_FAILURE:
			return { ...state, loading: false, error: action.payload };

		// ADD TODO
		case types.ADD_TODO_REQUEST:
			return {
				...state,
				operationStatus: {
					...state.operationStatus,
					add: { loading: true, error: null },
				},
			};

		case types.ADD_TODO_SUCCESS:
			return {
				...state,
				items: [action.payload, ...state.items],
				operationStatus: {
					...state.operationStatus,
					add: { loading: false, error: null },
				},
			};

		case types.ADD_TODO_FAILURE:
			return {
				...state,
				operationStatus: {
					...state.operationStatus,
					add: { loading: false, error: action.payload },
				},
			};

		// UPDATE TODO
		case types.UPDATE_TODO_REQUEST:
			return {
				...state,
				operationStatus: {
					...state.operationStatus,
					update: { loading: true, error: null },
				},
			};

		case types.UPDATE_TODO_SUCCESS:
			return {
				...state,
				items: state.items.map((todo) =>
					todo.id === action.payload.id
						? { ...todo, ...action.payload.updatedData }
						: todo,
				),
				operationStatus: {
					...state.operationStatus,
					update: { loading: false, error: null },
				},
			};

		case types.UPDATE_TODO_FAILURE:
			return {
				...state,
				operationStatus: {
					...state.operationStatus,
					update: { loading: false, error: action.payload },
				},
			};

		// DELETE TODO
		case types.DELETE_TODO_REQUEST:
			return {
				...state,
				operationStatus: {
					...state.operationStatus,
					delete: { loading: true, error: null },
				},
			};

		case types.DELETE_TODO_SUCCESS:
			return {
				...state,
				items: state.items.filter((todo) => todo.id !== action.payload),
				operationStatus: {
					...state.operationStatus,
					delete: { loading: false, error: null },
				},
			};

		case types.DELETE_TODO_FAILURE:
			return {
				...state,
				operationStatus: {
					...state.operationStatus,
					delete: { loading: false, error: action.payload },
				},
			};

		case types.CLEAR_TODOS_ERROR:
			return {
				...state,
				error: null,
				operationStatus: {
					add: { loading: false, error: null },
					update: { loading: false, error: null },
					delete: { loading: false, error: null },
				},
			};

		default:
			return state;
	}
};

export default todosReducer;
