// store/filters/filtersSelectors.js
import { selectTodos } from '../todos/todosSelectors';

export const selectSearchTerm = (state) => state.filters.searchTerm;
export const selectSortAlphabetical = (state) => state.filters.sortAlphabetical;

// Функция для фильтрации и сортировки (без мемоизации)
export const selectFilteredAndSortedTodos = (state) => {
	const todos = selectTodos(state);
	const searchTerm = selectSearchTerm(state);
	const sortAlphabetical = selectSortAlphabetical(state);

	let result = [...todos];

	// Фильтрация по поиску
	if (searchTerm) {
		result = result.filter(todo =>
			todo.title.toLowerCase().includes(searchTerm.toLowerCase())
		);
	}

	// Сортировка
	if (sortAlphabetical) {
		result.sort((a, b) =>
			a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' })
		);
	}

	return result;
};

// Функция для статистики фильтрации (без мемоизации)
export const selectFilterStats = (state) => {
	const filteredTodos = selectFilteredAndSortedTodos(state);
	const allTodos = selectTodos(state);
	const searchTerm = selectSearchTerm(state);
	const sortAlphabetical = selectSortAlphabetical(state);

	return {
		filteredCount: filteredTodos.length,
		totalCount: allTodos.length,
		searchTerm,
		sortAlphabetical
	};
};

