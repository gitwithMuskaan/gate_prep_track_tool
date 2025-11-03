import React from 'react';
import { BookOpen, FileText, RotateCcw } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';

interface HeaderProps {
  currentExam: 'GATE DA' | 'GATE CS';
  onSwitchExam: (exam: 'GATE DA' | 'GATE CS') => void;
  currentView: 'tracker' | 'syllabus' | 'pyq';
  onViewChange: (view: 'tracker' | 'syllabus' | 'pyq') => void;
}

const Header: React.FC<HeaderProps> = ({ currentExam, onSwitchExam, currentView, onViewChange }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">GATE Tracker</h1>
            </div>
            
            {currentView !== 'pyq' && (
              <div className="hidden md:flex items-center space-x-4">
                <button
                  onClick={() => onSwitchExam('GATE DA')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    currentExam === 'GATE DA'
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  GATE DA
                </button>
                <button
                  onClick={() => onSwitchExam('GATE CS')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    currentExam === 'GATE CS'
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  GATE CS
                </button>
              </div>
            )}
            
            <div className="hidden md:flex items-center space-x-2 ml-6 pl-6 border-l border-gray-200 dark:border-gray-600">
              <button
                onClick={() => onViewChange('tracker')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'tracker'
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Tracker</span>
              </button>
              <button
                onClick={() => onViewChange('pyq')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'pyq'
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <RotateCcw className="h-4 w-4" />
                <span>PYQ Tracker</span>
              </button>
              <button
                onClick={() => onViewChange('syllabus')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'syllabus'
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Syllabus</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            
            {/* Mobile view switcher */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={() => onViewChange('tracker')}
                className={`p-2 rounded-lg transition-colors ${
                  currentView === 'tracker'
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                title="Tracker"
              >
                <BookOpen className="h-5 w-5" />
              </button>
              <button
                onClick={() => onViewChange('pyq')}
                className={`p-2 rounded-lg transition-colors ${
                  currentView === 'pyq'
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                title="PYQ Tracker"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
              <button
                onClick={() => onViewChange('syllabus')}
                className={`p-2 rounded-lg transition-colors ${
                  currentView === 'syllabus'
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                title="Syllabus"
              >
                <FileText className="h-5 w-5" />
              </button>
            </div>
            
            <DarkModeToggle />
            
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 underline"
              title="Clear cache and reload"
            >
              Refresh Data
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
