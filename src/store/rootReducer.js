import { combineReducers } from 'redux';
import todosReducer from './todos/todosReducer';
import uiReducer from './ui/uiReducer';
import filtersReducer from './filters/filtersReducer';

const rootReducer = combineReducers({
	todos: todosReducer,
	ui: uiReducer,
	filters: filtersReducer,
});

export default rootReducer;
