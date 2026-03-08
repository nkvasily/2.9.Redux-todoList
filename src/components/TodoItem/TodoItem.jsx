// src/components/TodoItem/TodoItem.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './TodoItem.module.css';
import { setEditingId, clearEditingId } from '../../store/ui/uiActions';
import { selectIsEditing } from '../../store/ui/uiSelectors';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
	const dispatch = useDispatch();
	// Вызываем селектор с параметром
	const isEditing = useSelector(state => selectIsEditing(state, todo.id));
	const [editText, setEditText] = useState(todo.title);

	const handleToggle = async () => {
		try {
			await onUpdate(todo.id, { completed: !todo.completed });
		} catch (error) {
			console.error('Ошибка при изменении статуса:', error);
		}
	};

	const handleEdit = () => {
		dispatch(setEditingId(todo.id));
		setEditText(todo.title);
	};

	const handleSave = async () => {
		if (!editText.trim()) {
			alert('Текст задачи не может быть пустым');
			return;
		}

		try {
			await onUpdate(todo.id, { title: editText.trim() });
			dispatch(clearEditingId());
		} catch (error) {
			console.error('Ошибка при сохранении:', error);
		}
	};

	const handleCancel = () => {
		dispatch(clearEditingId());
		setEditText(todo.title);
	};

	const handleDelete = async () => {
		if (window.confirm(`Удалить задачу "${todo.title}"?`)) {
			try {
				await onDelete(todo.id);
			} catch (error) {
				console.error('Ошибка при удалении:', error);
			}
		}
	};

	if (isEditing) {
		return (
			<li className={styles.item}>
				<input
					type="text"
					value={editText}
					onChange={(e) => setEditText(e.target.value)}
					className={styles.editInput}
					autoFocus
				/>
				<div className={styles.editActions}>
					<button onClick={handleSave} className={styles.saveBtn}>
						Сохранить
					</button>
					<button onClick={handleCancel} className={styles.cancelBtn}>
						Отмена
					</button>
				</div>
			</li>
		);
	}

	return (
		<li className={`${styles.item} ${todo.completed ? styles.completed : ''}`}>
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={handleToggle}
				className={styles.checkbox}
			/>

			<span
				className={styles.title}
				onDoubleClick={handleEdit}
				title="Двойной клик для редактирования"
			>
				{todo.title}
			</span>

			<div className={styles.actions}>
				<button onClick={handleEdit} className={styles.editBtn}>
					Редактировать
				</button>
				<button onClick={handleDelete} className={styles.deleteBtn}>
					Удалить
				</button>
			</div>
		</li>
	);
};

export default TodoItem;
