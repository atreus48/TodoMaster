
import React, { useState, useRef, useEffect } from 'react';
import { Todo } from '../types';
import { EditIcon, DeleteIcon, SaveIcon } from './icons';

interface TodoItemProps {
  todo: Todo;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onEditTodo: (id: string, newText: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggleTodo, onDeleteTodo, onEditTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim()) {
      onEditTodo(todo.id, editText.trim());
      setIsEditing(false);
    } else {
        onDeleteTodo(todo.id);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div className="group flex items-center p-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
      <div className="flex-shrink-0 mr-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
          className="w-6 h-6 rounded-full text-purple-600 bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:ring-purple-500 transition-all duration-200 cursor-pointer"
        />
      </div>
      
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent focus:outline-none text-lg text-gray-700 dark:text-gray-300"
        />
      ) : (
        <span
          className={`flex-grow text-lg cursor-pointer ${
            todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-700 dark:text-gray-300'
          }`}
          onClick={() => setIsEditing(true)}
        >
          {todo.text}
        </span>
      )}

      <div className="ml-4 flex items-center space-x-2">
        {isEditing ? (
            <button onClick={handleSave} className="text-green-500 hover:text-green-600 opacity-100 transition-opacity p-1">
                <SaveIcon className="w-5 h-5"/>
            </button>
        ) : (
            <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity p-1">
                <EditIcon className="w-5 h-5"/>
            </button>
        )}
        <button onClick={() => onDeleteTodo(todo.id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1">
            <DeleteIcon className="w-5 h-5"/>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
