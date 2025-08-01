import React from 'react';

interface TextInputProps {
  text: string;
  setText: (text: string) => void;
}

const TextInput: React.FC<TextInputProps> = ({ text, setText }) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2">
        Enter Text
      </label>
      <textarea
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter the text you want to convert to speech..."
      />
    </div>
  );
};

export default TextInput;
