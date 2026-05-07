import React, { useState } from 'react';

interface Props {
  onSave: (key: string) => void;
  hasKey: boolean;
}

export const ApiKeyInput: React.FC<Props> = ({ onSave, hasKey }) => {
  const [value, setValue] = useState('');
  const [visible, setVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSave(value.trim());
      setValue('');
    }
  };

  if (hasKey) {
    return (
      <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full border border-green-200 dark:border-green-800">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        API key connected
        <button
          onClick={() => onSave('')}
          className="ml-1 text-gray-400 hover:text-red-400 transition-colors"
        >
          ×
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative">
          <input
            type={visible ? 'text' : 'password'}
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="Enter Gemini API key..."
            className="text-xs bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full px-3 py-1.5 pr-8 focus:outline-none focus:ring-2 focus:ring-violet-400 w-52 text-gray-700 dark:text-gray-200 placeholder-gray-400"
          />
          <button
            type="button"
            onClick={() => setVisible(v => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
          >
            {visible ? '🙈' : '👁'}
          </button>
        </div>
        <button
          type="submit"
          disabled={!value.trim()}
          className="text-xs bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white px-3 py-1.5 rounded-full transition-colors"
        >
          Connect
        </button>
      </form>
      <a
        href="https://aistudio.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-violet-400 hover:text-violet-600 underline"
      >
        Get a free API key at aistudio.google.com
      </a>
    </div>
  );
};
