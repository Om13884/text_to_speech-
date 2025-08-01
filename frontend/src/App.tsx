
import { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedVoice, setSelectedVoice] = useState('female1');

  const voices = {
    female1: 'US Female (Jenny)',
    female2: 'US Female (Aria)',
    male1: 'US Male (Guy)',
    male2: 'US Male (Davis)',
    british_female: 'British Female (Sonia)',
    british_male: 'British Male (Ryan)',
    australian: 'Australian Female (Natasha)',
  };

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError('Please enter some text to convert');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('text', text);
      formData.append('voice', selectedVoice);
      const response = await fetch('http://127.0.0.1:8000/generate-voice', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to generate voice' }));
        throw new Error(errorData.error || 'Failed to generate voice');
      }
      const data = await response.json();
      setAudioUrl(`http://127.0.0.1:8000/output/${data.filename}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#23262b] flex flex-col items-center justify-center px-2 py-8">
      {/* Header */}
      <div className="w-full max-w-5xl flex flex-row items-center justify-between mb-8">
        <div className="text-2xl font-bold text-white tracking-wide" style={{ letterSpacing: '0.04em' }}>
          AI Voice Cloning TTS
        </div>
      </div>

      {/* Card */}
      <div className="w-full max-w-5xl bg-[#f4f7fa] rounded-2xl shadow-xl p-8">
        {/* Text Input Section */}
        <div className="mb-8">
          <label className="block text-[#2a4b7c] text-md font-semibold mb-2" style={{ letterSpacing: '0.04em' }}>
            Enter Text to Convert
          </label>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Enter text to convert to speech..."
            className="w-full rounded-lg px-4 py-3 bg-white text-[#2a4b7c] border border-[#dbe3ed] focus:ring-2 focus:ring-[#2a4b7c] placeholder-[#b0b8c1] font-medium resize-none"
            rows={4}
            style={{ fontFamily: 'inherit' }}
          />
        </div>

        {/* Voice Selection Section */}
        <div className="mb-8">
          <label className="block text-[#2a4b7c] text-md font-semibold mb-2" style={{ letterSpacing: '0.04em' }}>
            Select Voice
          </label>
          <div className="grid grid-cols-3 gap-4">
            {Object.entries(voices).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSelectedVoice(key)}
                className={`p-4 rounded-xl text-left transition-all ${
                  selectedVoice === key
                    ? 'bg-[#2a4b7c] text-white shadow-lg'
                    : 'bg-white text-[#2a4b7c] hover:bg-[#e6eaf1] shadow'
                }`}
              >
                <div className="font-semibold">{label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Convert Button and Audio Player Section */}
        <div className="flex flex-col items-center gap-6">
          <button
            onClick={() => handleSubmit()}
            disabled={loading}
            className={`px-8 py-3 rounded-lg font-semibold text-white transition-all ${
              loading
                ? 'bg-[#4c6b99] cursor-not-allowed'
                : 'bg-[#2a4b7c] hover:bg-[#1e3557] shadow-lg'
            }`}
          >
            {loading ? 'Converting...' : 'Convert to Speech'}
          </button>

          {loading && (
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-[#2a4b7c] border-t-transparent"></div>
              <span className="text-[#2a4b7c]">Converting text to speech...</span>
            </div>
          )}

          {error && (
            <div className="text-red-500 text-center">{error}</div>
          )}

          {audioUrl && !loading && (
            <div className="w-full bg-white rounded-xl p-6 shadow">
              <div className="font-semibold text-[#2a4b7c] mb-4">Generated Audio</div>
              <audio controls className="w-full">
                <source src={audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
