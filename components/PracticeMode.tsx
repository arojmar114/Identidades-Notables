import React, { useState, useEffect, useRef } from 'react';
import { IdentityType, MathProblem, ProblemType } from '../types';
import { generateMathProblem, validateAnswer } from '../services/geminiService';
import MathRender from './MathRender';
import Button from './Button';
import { Calculator, Check, RefreshCw, ArrowRight, Lightbulb, AlertCircle } from 'lucide-react';

interface PracticeModeProps {
  onExit: () => void;
}

const PracticeMode: React.FC<PracticeModeProps> = ({ onExit }) => {
  const [problem, setProblem] = useState<MathProblem | null>(null);
  const [loading, setLoading] = useState(true);
  const [userAnswer, setUserAnswer] = useState('');
  const [validating, setValidating] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; corrected?: string } | null>(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadNewProblem = async () => {
    setLoading(true);
    setResult(null);
    setUserAnswer('');
    setShowHint(false);
    try {
      const newProblem = await generateMathProblem(IdentityType.MIXED);
      setProblem(newProblem);
      // Auto focus input after loading
      setTimeout(() => inputRef.current?.focus(), 100);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNewProblem();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCheck = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!problem || !userAnswer.trim()) return;

    setValidating(true);
    try {
      const validation = await validateAnswer(problem, userAnswer);
      
      if (validation.isCorrect) {
        setScore(s => s + 10 + (streak * 2));
        setStreak(s => s + 1);
        setResult({ success: true, message: validation.feedback });
      } else {
        setStreak(0);
        setResult({ 
          success: false, 
          message: validation.feedback,
          corrected: validation.correctedAnswer 
        });
      }
    } catch (error) {
      setResult({ success: false, message: "Error de conexión. Intenta de nuevo." });
    } finally {
      setValidating(false);
    }
  };

  const insertSymbol = (symbol: string) => {
    setUserAnswer(prev => prev + symbol);
    inputRef.current?.focus();
  };

  if (loading && !problem) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        <p className="text-slate-500 animate-pulse">Generando ejercicio con IA...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header / Scoreboard */}
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center space-x-4">
          <button onClick={onExit} className="text-slate-400 hover:text-slate-700 text-sm font-medium flex items-center">
            ← Volver
          </button>
        </div>
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <p className="text-xs text-slate-500 uppercase font-bold">Racha</p>
            <p className="text-xl font-bold text-orange-500">🔥 {streak}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-500 uppercase font-bold">Puntos</p>
            <p className="text-xl font-bold text-indigo-600">{score}</p>
          </div>
        </div>
      </div>

      {/* Problem Card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100 mb-6">
        <div className="bg-indigo-600 p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500 text-indigo-50">
              {problem?.difficulty}
            </span>
            <span className="text-indigo-200 text-sm font-medium tracking-wider uppercase">
              {problem?.type === ProblemType.EXPAND ? 'Desarrolla' : 'Factoriza'}
            </span>
          </div>
          <div className="text-center py-8">
            <div className="text-4xl md:text-5xl font-bold tracking-tight">
              <MathRender expression={problem?.expression || ''} />
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {/* Hint Section */}
          {showHint && (
            <div className="mb-6 bg-yellow-50 border border-yellow-100 text-yellow-800 p-4 rounded-lg flex items-start animate-fade-in">
              <Lightbulb className="w-5 h-5 mr-3 mt-0.5 text-yellow-600 flex-shrink-0" />
              <p className="text-sm">{problem?.hint}</p>
            </div>
          )}

          {/* Input Area */}
          <form onSubmit={handleCheck}>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">Tu respuesta:</label>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  disabled={result !== null || validating}
                  placeholder="Ej: x^2 + 6x + 9"
                  className={`block w-full pl-4 pr-12 py-4 text-lg border-2 rounded-xl shadow-sm focus:outline-none transition-colors
                    ${result?.success === true 
                      ? 'border-green-500 bg-green-50 text-green-900' 
                      : result?.success === false
                        ? 'border-red-300 bg-red-50 text-red-900'
                        : 'border-slate-200 focus:border-indigo-500 text-slate-900'
                    }`}
                />
                <div className="absolute right-3 top-3 flex space-x-1">
                  {/* Virtual Key Helpers */}
                  <button
                    type="button"
                    onClick={() => insertSymbol('^2')}
                    className="p-2 text-xs bg-slate-100 hover:bg-slate-200 rounded text-slate-600 font-semibold transition-colors"
                    title="Cuadrado"
                    disabled={result !== null}
                  >
                    x²
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSymbol('+')}
                    className="p-2 text-xs bg-slate-100 hover:bg-slate-200 rounded text-slate-600 font-semibold transition-colors"
                    disabled={result !== null}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Feedback Area */}
              {result && (
                <div className={`rounded-lg p-4 flex items-start ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {result.success ? (
                    <Check className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium">{result.success ? '¡Correcto!' : 'Incorrecto'}</p>
                    <p className="text-sm mt-1">{result.message}</p>
                    {!result.success && result.corrected && (
                      <div className="mt-2 pt-2 border-t border-red-200">
                        <p className="text-xs uppercase font-bold text-red-600 mb-1">Solución:</p>
                        <MathRender expression={result.corrected} className="font-bold" />
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4">
                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className={`text-sm font-medium flex items-center transition-colors ${showHint ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
                  disabled={result !== null}
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  {showHint ? 'Ocultar pista' : 'Ver pista'}
                </button>

                <div className="flex space-x-3">
                  {result ? (
                    <Button 
                      type="button" 
                      onClick={loadNewProblem} 
                      variant={result.success ? "primary" : "secondary"}
                      className="w-full md:w-auto"
                    >
                      <span className="flex items-center">
                        Siguiente <ArrowRight className="w-4 h-4 ml-2" />
                      </span>
                    </Button>
                  ) : (
                    <Button 
                      type="submit" 
                      loading={validating}
                      disabled={!userAnswer}
                      className="w-full md:w-auto"
                    >
                      <span className="flex items-center">
                        Comprobar <Calculator className="w-4 h-4 ml-2" />
                      </span>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      
      {/* Tips */}
      {!result && (
        <p className="text-center text-xs text-slate-400">
          Tip: Usa el símbolo <code>^</code> para potencias (ej: x^2) o los botones de ayuda.
        </p>
      )}
    </div>
  );
};

export default PracticeMode;