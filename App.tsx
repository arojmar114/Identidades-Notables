import React, { useState } from 'react';
import { ViewState, IdentityType } from './types';
import ReferenceCard from './components/ReferenceCard';
import PracticeMode from './components/PracticeMode';
import Button from './components/Button';
import { BookOpen, PlayCircle, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12 animate-fade-in">
      <div className="text-center space-y-4 max-w-2xl mx-auto px-4">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-4">
          <GraduationCap className="w-10 h-10 text-indigo-600" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Identidades <span className="text-indigo-600">Notables</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto leading-relaxed">
          Domina los productos notables con práctica infinita impulsada por inteligencia artificial.
          Aprende, practica y valida tus resultados al instante.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl px-4">
        <button 
          onClick={() => setView(ViewState.REFERENCE)}
          className="group relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl border border-slate-100 transition-all duration-300 text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 bg-emerald-50 w-32 h-32 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <BookOpen className="w-10 h-10 text-emerald-500 mb-4 relative z-10" />
          <h2 className="text-2xl font-bold text-slate-800 mb-2 relative z-10">Aprender</h2>
          <p className="text-slate-500 relative z-10">Repasa las fórmulas clave: cuadrado de la suma, resta y suma por diferencia.</p>
        </button>

        <button 
          onClick={() => setView(ViewState.PRACTICE)}
          className="group relative p-8 bg-indigo-600 rounded-2xl shadow-lg hover:shadow-xl hover:bg-indigo-700 transition-all duration-300 text-left overflow-hidden"
        >
           <div className="absolute top-0 right-0 bg-indigo-500 w-32 h-32 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 opacity-50"></div>
          <PlayCircle className="w-10 h-10 text-white mb-4 relative z-10" />
          <h2 className="text-2xl font-bold text-white mb-2 relative z-10">Practicar</h2>
          <p className="text-indigo-100 relative z-10">Resuelve ejercicios infinitos generados por IA con corrección inteligente.</p>
        </button>
      </div>
    </div>
  );

  const renderReference = () => (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Button variant="ghost" onClick={() => setView(ViewState.HOME)} className="mr-4">
          ← Inicio
        </Button>
        <h2 className="text-2xl font-bold text-slate-800">Fórmulas de Referencia</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ReferenceCard
          title="Cuadrado de una Suma"
          type={IdentityType.SQUARE_SUM}
          formula="(a + b)^2 = a^2 + 2ab + b^2"
          example="(x + 3)^2 = x^2 + 6x + 9"
          description="El cuadrado de una suma es igual al cuadrado del primero, más el doble del primero por el segundo, más el cuadrado del segundo."
        />
        <ReferenceCard
          title="Cuadrado de una Diferencia"
          type={IdentityType.SQUARE_DIFF}
          formula="(a - b)^2 = a^2 - 2ab + b^2"
          example="(x - 4)^2 = x^2 - 8x + 16"
          description="El cuadrado de una diferencia es igual al cuadrado del primero, menos el doble del primero por el segundo, más el cuadrado del segundo."
        />
        <ReferenceCard
          title="Suma por Diferencia"
          type={IdentityType.DIFF_SQUARES}
          formula="(a + b)(a - b) = a^2 - b^2"
          example="(x + 5)(x - 5) = x^2 - 25"
          description="La suma de dos términos multiplicada por su diferencia es igual a la diferencia de sus cuadrados."
        />
      </div>
      
      <div className="mt-12 text-center bg-slate-100 rounded-xl p-8">
        <h3 className="text-xl font-bold text-slate-800 mb-2">¿Listo para probar?</h3>
        <p className="text-slate-600 mb-6">Pon a prueba lo aprendido con ejercicios interactivos.</p>
        <Button size="lg" onClick={() => setView(ViewState.PRACTICE)}>
          Ir a Practicar
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Simple Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setView(ViewState.HOME)}>
              <GraduationCap className="h-8 w-8 text-indigo-600 mr-2" />
              <span className="font-bold text-xl text-slate-900">MathMaster</span>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setView(ViewState.REFERENCE)}
                className={`text-sm font-medium transition-colors ${view === ViewState.REFERENCE ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Fórmulas
              </button>
              <button 
                onClick={() => setView(ViewState.PRACTICE)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === ViewState.PRACTICE ? 'bg-indigo-100 text-indigo-700' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
              >
                Practicar
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-6">
        {view === ViewState.HOME && renderHome()}
        {view === ViewState.REFERENCE && renderReference()}
        {view === ViewState.PRACTICE && (
          <div className="px-4 animate-fade-in">
            <PracticeMode onExit={() => setView(ViewState.HOME)} />
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            Impulsado por Google Gemini • Creado para aprender
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
