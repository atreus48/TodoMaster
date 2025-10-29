
import React, { useState } from 'react';
import { WandIcon } from './icons';

interface TodoInputProps {
  onAddTodo: (text: string) => void;
  onSuggestTodos: (prompt: string) => void;
  isLoading: boolean;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAddTodo, onSuggestTodos, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTodo(text);
    setText('');
  };

  const handleSuggest = () => {
    if(text.trim() === '') return;
    onSuggestTodos(text);
    setText('');
  }

  return (
    <div className="relative p-4 flex items-center">
      <div className="w-6 h-6 border-2 rounded-full border-gray-200 dark:border-gray-700 mr-4 flex-shrink-0"></div>
      <form onSubmit={handleSubmit} className="w-full flex">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Create a new todo or ask AI to plan..."
          className="w-full bg-transparent focus:outline-none text-lg text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500"
          disabled={isLoading}
        />
        <button
            type="button"
            onClick={handleSuggest}
            disabled={isLoading || text.trim() === ''}
            className="ml-4 p-2 text-purple-600 dark:text-purple-400 rounded-full hover:bg-purple-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            aria-label="Suggest tasks with AI"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <WandIcon className="w-5 h-5" />
          )}
        </button>
      </form>
    </div>
  );
};

export default TodoInput;
