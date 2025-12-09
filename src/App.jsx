import React, { useState } from 'react';
import DataTransformation from './components/DataTransformation';
import FilteringAndSorting from './components/FilteringAndSorting';
import AsyncDataHandling from './components/AsyncDataHandling';
import ComplexDataStructures from './components/ComplexDataStructures';
import DebounceHook from './components/DebounceHook';
import TypeScriptGymnastics from './components/TypeScriptGymnastics';
import StateManagement from './components/StateManagement';
import GenericComponent from './components/GenericComponent';
import PerformanceOptimization from './components/PerformanceOptimization';
import IntegratedPractice from './components/IntegratedPractice';

function App() {
  const [currentExercise, setCurrentExercise] = useState('data-transformation');

  const exercises = [
    { id: 'data-transformation', name: 'Data Transformation', component: <DataTransformation /> },
    { id: 'filtering-sorting', name: 'Filtering & Sorting', component: <FilteringAndSorting /> },
    { id: 'async-data', name: 'Async Data Handling', component: <AsyncDataHandling /> },
    { id: 'complex-data', name: 'Complex Data Structures', component: <ComplexDataStructures /> },
    { id: 'debounce-hook', name: 'Debounce Hook', component: <DebounceHook /> },
    { id: 'typescript', name: 'TypeScript Gymnastics', component: <TypeScriptGymnastics /> },
    { id: 'state-management', name: 'State Management', component: <StateManagement /> },
    { id: 'generic-component', name: 'Generic Component', component: <GenericComponent /> },
    { id: 'performance', name: 'Performance Optimization', component: <PerformanceOptimization /> },
    { id: 'integrated', name: 'Integrated Practice', component: <IntegratedPractice /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-72 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white shadow-2xl">
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-8 text-white">前端實作練習</h1>
          <nav className="space-y-2">
            {exercises.map((exercise, index) => (
              <button
                key={exercise.id}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                  currentExercise === exercise.id
                    ? 'bg-white/30 font-semibold shadow-lg transform scale-105'
                    : 'bg-white/10 hover:bg-white/20 hover:translate-x-1'
                }`}
                onClick={() => setCurrentExercise(exercise.id)}
              >
                <span className="text-sm opacity-75">{index + 1}.</span> {exercise.name}
              </button>
            ))}
          </nav>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        {exercises.find((ex) => ex.id === currentExercise)?.component}
      </main>
    </div>
  );
}

export default App;
