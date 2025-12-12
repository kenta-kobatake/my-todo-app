'use client';

import { useState } from 'react';

interface Todo {
  id: string;
  text: string;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: inputValue.trim(),
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-16 px-8 bg-white dark:bg-black sm:px-16">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 mb-8">
          TODOアプリ
        </h1>

        <div className="w-full max-w-2xl mb-8">
          <div className="flex gap-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="新しいTODOを入力..."
              className="flex-1 px-4 py-3 rounded-lg border border-solid border-black/[.08] dark:border-white/[.145] bg-white dark:bg-[#1a1a1a] text-black dark:text-zinc-50 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-black/[.08] dark:focus:ring-white/[.145] transition-colors"
            />
            <button
              onClick={handleAddTodo}
              className="px-6 py-3 rounded-lg bg-black dark:bg-white text-white dark:text-black font-medium transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] focus:outline-none focus:ring-2 focus:ring-black/[.08] dark:focus:ring-white/[.145]"
            >
              追加
            </button>
          </div>
        </div>

        <div className="w-full max-w-2xl">
          {todos.length === 0 ? (
            <p className="text-center text-zinc-600 dark:text-zinc-400 text-lg">
              TODOがありません。上記のフォームから追加してください。
            </p>
          ) : (
            <ul className="space-y-3">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className="px-4 py-3 rounded-lg border border-solid border-black/[.08] dark:border-white/[.145] bg-white dark:bg-[#1a1a1a] text-black dark:text-zinc-50"
                >
                  {todo.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
