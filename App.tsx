import React, { useState } from 'react';
import Header from './components/Header';
import TranscriptInput from './components/TranscriptInput';
import AnalysisResult from './components/AnalysisResult';
import { AnalysisResult as AnalysisResultType, ProcessingState } from './types';
import { analyzeTranscript } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [result, setResult] = useState<AnalysisResultType | null>(null);
  const [status, setStatus] = useState<ProcessingState['status']>('idle');
  const [error, setError] = useState<string | undefined>(undefined);

  const handleAnalyze = async (transcript: string) => {
    setStatus('loading');
    setError(undefined);
    setResult(null);

    try {
      const data = await analyzeTranscript(transcript);
      setResult(data);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-in fade-in slide-in-from-top-4">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold">Analysis Failed</h3>
              <p className="text-sm opacity-90">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          {/* Input Column */}
          <div className="lg:col-span-5 h-full">
            <div className="lg:sticky lg:top-24 h-full">
              <TranscriptInput 
                onAnalyze={handleAnalyze} 
                isLoading={status === 'loading'} 
              />
            </div>
          </div>

          {/* Output Column */}
          <div className="lg:col-span-7">
            <AnalysisResult result={result} />
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} MeetingMind AI. All processing happens securely via Google Gemini.
        </div>
      </footer>
    </div>
  );
};

export default App;