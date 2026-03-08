import * as types from './filtersTypes';

const initialState = {
	searchTerm: '',
	sortAlphabetical: false,
};

const filtersReducer = (state = initialState, action) => {
	switch (action.type) {
		case types.SET_SEARCH_TERM:
			return { ...state, searchTerm: action.payload };

		case types.SET_SORT_ALPHABETICAL:
			return { ...state, sortAlphabetical: action.payload };

		case types.CLEAR_FILTERS:
			return initialState;

		default:
			return state;
	}
};

export default filtersReducer;
