import * as types from './filtersTypes';

export const setSearchTerm = (term) => ({
	type: types.SET_SEARCH_TERM,
	payload: term,
});

export const setSortAlphabetical = (isSorted) => ({
	type: types.SET_SORT_ALPHABETICAL,
	payload: isSorted,
});

export const toggleSort = () => (dispatch, getState) => {
	const { sortAlphabetical } = getState().filters;
	dispatch(setSortAlphabetical(!sortAlphabetical));
};

export const clearFilters = () => ({
	type: types.CLEAR_FILTERS,
});
