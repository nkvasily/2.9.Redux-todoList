import * as types from './todosTypes';

// FETCH TODOS
export const fetchTodosRequest = () => ({
	type: types.FETCH_TODOS_REQUEST,
});

export const fetchTodosSuccess = (todos) => ({
	type: types.FETCH_TODOS_SUCCESS,
	payload: todos,
});

export const fetchTodosFailure = (error) => ({
	type: types.FETCH_TODOS_FAILURE,
	payload: error,
});

// ADD TODO
export const addTodoRequest = () => ({
	type: types.ADD_TODO_REQUEST,
});

export const addTodoSuccess = (todo) => ({
	type: types.ADD_TODO_SUCCESS,
	payload: todo,
});

export const addTodoFailure = (error) => ({
	type: types.ADD_TODO_FAILURE,
	payload: error,
});

// UPDATE TODO
export const updateTodoRequest = () => ({
	type: types.UPDATE_TODO_REQUEST,
});

export const updateTodoSuccess = (id, updatedData) => ({
	type: types.UPDATE_TODO_SUCCESS,
	payload: { id, updatedData },
});

export const updateTodoFailure = (error) => ({
	type: types.UPDATE_TODO_FAILURE,
	payload: error,
});

// DELETE TODO
export const deleteTodoRequest = () => ({
	type: types.DELETE_TODO_REQUEST,
});

export const deleteTodoSuccess = (id) => ({
	type: types.DELETE_TODO_SUCCESS,
	payload: id,
});

export const deleteTodoFailure = (error) => ({
	type: types.DELETE_TODO_FAILURE,
	payload: error,
});

// CLEAR ERROR
export const clearTodosError = () => ({
	type: types.CLEAR_TODOS_ERROR,
});

// THUNK ACTIONS
export const fetchTodos = () => async (dispatch) => {
	dispatch(fetchTodosRequest());
	try {
		const response = await fetch('http://localhost:3000/todos');
		if (!response.ok) throw new Error('Ошибка загрузки');
		const data = await response.json();
		dispatch(fetchTodosSuccess(data));
	} catch (error) {
		dispatch(fetchTodosFailure(error.message));
	}
};

export const addTodo = (newTodo) => async (dispatch) => {
	dispatch(addTodoRequest());
	try {
		const response = await fetch('http://localhost:3000/todos', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(newTodo),
		});
		if (!response.ok) throw new Error('Ошибка при добавлении задачи');
		const createdTodo = await response.json();
		dispatch(addTodoSuccess(createdTodo));

		// Автоочистка ошибки через 3 секунды
		setTimeout(() => dispatch(clearTodosError()), 3000);
	} catch (error) {
		dispatch(addTodoFailure(error.message));
		setTimeout(() => dispatch(clearTodosError()), 3000);
	}
};

export const updateTodo = (id, updatedData) => async (dispatch) => {
	dispatch(updateTodoRequest());
	try {
		const response = await fetch(`http://localhost:3000/todos/${id}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(updatedData),
		});
		if (!response.ok) throw new Error('Ошибка при обновлении задачи');
		dispatch(updateTodoSuccess(id, updatedData));
		setTimeout(() => dispatch(clearTodosError()), 3000);
	} catch (error) {
		dispatch(updateTodoFailure(error.message));
		setTimeout(() => dispatch(clearTodosError()), 3000);
		throw error;
	}
};

export const deleteTodo = (id) => async (dispatch) => {
	dispatch(deleteTodoRequest());
	try {
		const response = await fetch(`http://localhost:3000/todos/${id}`, {
			method: 'DELETE',
		});
		if (!response.ok) throw new Error('Ошибка при удалении задачи');
		dispatch(deleteTodoSuccess(id));
		setTimeout(() => dispatch(clearTodosError()), 3000);
	} catch (error) {
		dispatch(deleteTodoFailure(error.message));
		setTimeout(() => dispatch(clearTodosError()), 3000);
		throw error;
	}
};
