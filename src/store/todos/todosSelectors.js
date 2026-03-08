// store/todos/todosSelectors.js
// Простые селекторы без мемоизации
export const selectTodos = (state) => state.todos.items;
export const selectTodosLoading = (state) => state.todos.loading;
export const selectTodosError = (state) => state.todos.error;
export const selectTodosOperationStatus = (state) => state.todos.operationStatus;

export const selectTodosStats = (state) => {
	const todos = selectTodos(state);
	return {
		total: todos.length,
		completed: todos.filter(todo => todo.completed).length,
		active: todos.filter(todo => !todo.completed).length
	};
};

