
import React, { useState, useMemo, useCallback } from 'react';
import { Todo, FilterType } from './types';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import { suggestTasks } from './services/geminiService';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const addTodo = useCallback((text: string) => {
    if (text.trim() === '') return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos(prevTodos => [newTodo, ...prevTodos]);
  }, []);

  const addSuggestedTodos = useCallback(async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const tasks = await suggestTasks(prompt);
      if (tasks.length === 0) {
        setError("Couldn't generate tasks. Try a different prompt.");
      } else {
        const newTodos: Todo[] = tasks.map(task => ({
          id: crypto.randomUUID(),
          text: task,
          completed: false,
        }));
        setTodos(prevTodos => [...newTodos, ...prevTodos]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, []);

  const editTodo = useCallback((id: string, newText: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  }, []);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeCount = useMemo(() => todos.filter(todo => !todo.completed).length, [todos]);

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <header className="w-full h-48 md:h-64 bg-gradient-to-br from-purple-600 to-indigo-700"></header>
      <main className="relative -mt-32 md:-mt-48 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold tracking-wider text-white uppercase">Todo</h1>
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl mb-6">
          <TodoInput onAddTodo={addTodo} onSuggestTodos={addSuggestedTodos} isLoading={isLoading} />
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow-md" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {todos.length > 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl">
            <TodoList
              todos={filteredTodos}
              onToggleTodo={toggleTodo}
              onDeleteTodo={deleteTodo}
              onEditTodo={editTodo}
            />
            <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 p-4 border-t border-gray-200 dark:border-gray-700">
              <span>{activeCount} items left</span>
              <div className="hidden sm:block">
                <TodoFilter currentFilter={filter} onSetFilter={setFilter} />
              </div>
              <button
                onClick={clearCompleted}
                className="hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
              >
                Clear Completed
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-2xl text-gray-500 dark:text-gray-400">
            <p>Your to-do list is empty.</p>
            <p className="mt-2 text-sm">Add a task or let Gemini suggest some for you!</p>
          </div>
        )}
         {todos.length > 0 && (
          <div className="mt-6 sm:hidden bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-4 flex justify-center">
             <TodoFilter currentFilter={filter} onSetFilter={setFilter} />
          </div>
        )}

        <footer className="text-center text-sm text-gray-400 dark:text-gray-500 mt-8 py-4">
          <p>Drag and drop to reorder list (not implemented).</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
