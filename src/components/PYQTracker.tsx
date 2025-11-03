import React, { useState } from 'react';
import { BookOpen, CheckCircle } from 'lucide-react';
import { Exam } from '../types';
import SubjectList from './SubjectList';
import TopicList from './TopicList';

interface PYQTrackerProps {
  gateCS: Exam;
  onToggleTopic: (examId: 'gateDA' | 'gateCS', subjectId: string, topicId: string) => void;
  onToggleRevision: (examId: 'gateDA' | 'gateCS', subjectId: string, topicId: string) => void;
}

const PYQTracker: React.FC<PYQTrackerProps> = ({
  gateCS,
  onToggleTopic,
  onToggleRevision
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const currentExamData = gateCS;
  const examId = 'gateCS';

  const handleSubjectClick = (subjectId: string) => {
    setSelectedSubject(selectedSubject === subjectId ? null : subjectId);
  };

  // Filter subjects based on selection
  const filteredSubjects = selectedSubject 
    ? currentExamData.subjects.filter(subject => subject.id === selectedSubject)
    : currentExamData.subjects;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* PYQ Tracker Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
            <BookOpen className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              PYQ Tracker
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track your Previous Year Questions practice progress
            </p>
          </div>
        </div>

        {/* PYQ Progress Overview */}
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="text-sm font-medium text-green-900 dark:text-green-100">
                  PYQ Progress
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-green-200 dark:bg-green-800 rounded-full h-2">
                  <div 
                    className="bg-green-600 dark:bg-green-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${currentExamData.progress}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-green-900 dark:text-green-100">
                  {currentExamData.progress}%
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-green-700 dark:text-green-300">
              <CheckCircle className="h-4 w-4" />
              <span>{currentExamData.completedTopics}/{currentExamData.totalTopics} PYQ sets completed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <SubjectList 
            subjects={currentExamData.subjects}
            examId={examId}
            selectedSubject={selectedSubject}
            onSubjectClick={handleSubjectClick}
          />
        </div>
        
        <div className="lg:col-span-2">
          <TopicList 
            subjects={filteredSubjects}
            examId={examId}
            onToggleTopic={onToggleTopic}
            onToggleRevision={onToggleRevision}
          />
        </div>
      </div>

      {/* PYQ Study Tips */}
      <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          PYQ Study Tips
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700 dark:text-blue-300">
          <div>
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Effective PYQ Practice:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li>Start with recent years (2023, 2022, 2021)</li>
              <li>Time yourself while solving questions</li>
              <li>Analyze patterns in question types</li>
              <li>Focus on weak areas identified in PYQs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Revision Strategy:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li>Revise incorrect answers regularly</li>
              <li>Create notes for tricky concepts</li>
              <li>Practice similar question patterns</li>
              <li>Take mock tests based on PYQ patterns</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PYQTracker;
