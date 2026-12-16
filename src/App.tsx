import { useState, type FormEvent } from 'react';
import { TaskItem } from './components/TaskItem';
import type { FilterType, Task } from './types/task';
import './App.css';

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function App() {
  const [input, setInput] = useState<string>('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [error, setError] = useState<string>('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = input.trim();

    if (!title) {
      setError('Please enter a task before adding.');
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks(old => [...old, newTask]);
    setInput('');
    setError('');
  }

  function toggleTask(id: string) {
    setTasks(old =>
      old.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks(old => old.filter(task => task.id !== id));
  }

  const totalCount = tasks.length;
  const completedCount = tasks.filter(task => task.completed).length;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const emptyMessage =
    totalCount === 0
      ? 'No tasks yet. Add your first task above!'
      : filter === 'active'
        ? 'No active tasks. Everything is done!'
        : 'No completed tasks yet.';

  return (
    <main className="todo-app">
      <section className="todo-card">
        <header className="todo-header">
          <p className="todo-header__eyebrow">Frontend Bootcamp · Week 04</p>
          <h1 className="todo-header__title">My Tasks</h1>
        </header>

        <form className="todo-form" onSubmit={handleSubmit} noValidate>
          <div className="todo-form__row">
            <input
              type="text"
              className={`todo-form__input ${error ? 'todo-form__input--error' : ''}`}
              value={input}
              onChange={event => {
                setInput(event.target.value);
                if (error) setError('');
              }}
              placeholder="Add a new task..."
              aria-label="New task"
              aria-invalid={Boolean(error)}
            />
            <button type="submit" className="todo-form__button">
              Add
            </button>
          </div>
          {error && (
            <p className="todo-form__error" role="alert">
              {error}
            </p>
          )}
        </form>

        <div className="todo-stats" aria-live="polite">
          <span className="todo-stats__pill">
            Total: <strong>{totalCount}</strong>
          </span>
          <span className="todo-stats__pill todo-stats__pill--completed">
            Completed: <strong>{completedCount}</strong>
          </span>
        </div>

        <div className="todo-filters" role="tablist" aria-label="Filter tasks">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={filter === value}
              className={`todo-filters__btn ${filter === value ? 'todo-filters__btn--active' : ''}`}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {filteredTasks.length === 0 ? (
          <p className="todo-empty">{emptyMessage}</p>
        ) : (
          <ul className="task-list">
            {filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
