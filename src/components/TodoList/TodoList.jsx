// src/components/TodoList/TodoList.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TodoItem from '../TodoItem/TodoItem';
import TodoForm from '../TodoForm/TodoForm';
import SearchBar from '../SearchBar/SearchBar';
import SortButton from '../SortButton/SortButton';

// Actions
import { fetchTodos, addTodo, updateTodo, deleteTodo } from '../../store/todos/todosActions';
import { setSearchTerm } from '../../store/filters/filtersActions';
import { toggleSort } from '../../store/filters/filtersActions';

// Selectors
import {
	selectTodosLoading,
	selectTodosError,
	selectTodosOperationStatus
} from '../../store/todos/todosSelectors';
import {
	selectFilteredAndSortedTodos,
	selectFilterStats
} from '../../store/filters/filtersSelectors';
import { selectOperationError } from '../../store/ui/uiSelectors';
import { selectSearchTerm, selectSortAlphabetical } from '../../store/filters/filtersSelectors';

const TodoList = () => {
	const dispatch = useDispatch();

	// Данные из Redux store
	const loading = useSelector(selectTodosLoading);
	const error = useSelector(selectTodosError);
	const operationError = useSelector(selectOperationError);
	const operationStatus = useSelector(selectTodosOperationStatus);

	// Вызываем селекторы напрямую - они будут пересчитываться при каждом рендере
	const filteredTodos = useSelector(selectFilteredAndSortedTodos);
	const filterStats = useSelector(selectFilterStats);
	const searchTerm = useSelector(selectSearchTerm);
	const sortAlphabetical = useSelector(selectSortAlphabetical);

	// Загрузка задач при монтировании
	useEffect(() => {
		dispatch(fetchTodos());
	}, [dispatch]);

	// Обработчики
	const handleAddTodo = (newTodo) => {
		dispatch(addTodo(newTodo));
	};

	const handleUpdateTodo = (id, updatedData) => {
		return dispatch(updateTodo(id, updatedData));
	};

	const handleDeleteTodo = (id) => {
		return dispatch(deleteTodo(id));
	};

	const handleSearchChange = (term) => {
		dispatch(setSearchTerm(term));
	};

	const handleToggleSort = () => {
		dispatch(toggleSort());
	};

	// Получаем текущую ошибку операции (из любого источника)
	const currentOperationError =
		operationError ||
		operationStatus.add.error ||
		operationStatus.update.error ||
		operationStatus.delete.error;

	return (
		<div className="todo-list">
			<TodoForm onAddTodo={handleAddTodo} />

			{currentOperationError && (
				<div className="operation-error">
					{currentOperationError}
				</div>
			)}

			<SearchBar
				searchTerm={searchTerm}
				onSearchChange={handleSearchChange}
				resultsCount={filterStats.filteredCount}
				totalCount={filterStats.totalCount}
			/>

			<SortButton
				isSorted={sortAlphabetical}
				onToggle={handleToggleSort}
			/>

			<div className="todo-stats">
				<div>
					Всего задач: {filterStats.totalCount} |
					Выполнено: {filterStats.totalCount - filterStats.filteredCount} |
					Активных: {filterStats.filteredCount}
				</div>
				<div className="stats-details">
					{searchTerm && (
						<span className="search-stats">
							Поиск: {filterStats.filteredCount} из {filterStats.totalCount}
						</span>
					)}
					{sortAlphabetical && (
						<span className="sort-stats">
							| Сортировка: по алфавиту
						</span>
					)}
				</div>
			</div>

			{loading && <div className="loading">Загрузка...</div>}
			{error && <div className="error">{error}</div>}

			{!loading && !error && (
				<>
					{filteredTodos.length === 0 ? (
						<div className="empty-state">
							{searchTerm ? (
								<>
									<p>По запросу "<strong>{searchTerm}</strong>" ничего не найдено</p>
									<button
										onClick={() => handleSearchChange('')}
										className="clear-search-btn"
									>
										Показать все задачи
									</button>
								</>
							) : (
								"Нет задач. Добавьте первую!"
							)}
						</div>
					) : (
						<ul className="todo-items">
							{filteredTodos.map((todo) => (
								<TodoItem
									key={todo.id}
									todo={todo}
									onUpdate={handleUpdateTodo}
									onDelete={handleDeleteTodo}
								/>
							))}
						</ul>
					)}
				</>
			)}
		</div>
	);
};

export default TodoList;
