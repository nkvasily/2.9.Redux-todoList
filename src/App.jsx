// 'src/App.jsx'
import { Provider } from 'react-redux';
import store from './store';
import TodoList from './components/TodoList/TodoList';
import styles from './App.module.css';

export function App() {
	return (
		<Provider store={store}>
			<div className={styles.app}>
				<h1>Составитель текущих задач</h1>
				<TodoList />
			</div>
		</Provider>
	);
}
