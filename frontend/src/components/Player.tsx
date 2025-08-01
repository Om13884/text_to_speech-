import React from 'react';

interface PlayerProps {
  audioUrl: string | null;
  fileName: string | null;
}

const Player: React.FC<PlayerProps> = ({ audioUrl, fileName }) => {
  if (!audioUrl) return null;

  return (
    <div className="mt-4">
      <div className="mb-2">
        <audio controls className="w-full">
          <source src={audioUrl} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>
      {fileName && (
        <a
          href={audioUrl}
          download={fileName}
          className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Download Audio
        </a>
      )}
    </div>
  );
};

export default Player;
