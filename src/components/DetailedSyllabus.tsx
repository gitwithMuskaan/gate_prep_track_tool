import React, { useState } from 'react';
import { ChevronDown, ChevronRight, BookOpen, FileText } from 'lucide-react';
import { DetailedSubject, SyllabusSubsection } from '../data/detailedSyllabus';

interface DetailedSyllabusProps {
  subjects: DetailedSubject[];
  examType: 'GATE CS' | 'GATE DA';
}

const DetailedSyllabus: React.FC<DetailedSyllabusProps> = ({ subjects, examType }) => {
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [expandedSubsections, setExpandedSubsections] = useState<Set<string>>(new Set());

  const toggleSubject = (subjectId: string) => {
    const newExpanded = new Set(expandedSubjects);
    if (newExpanded.has(subjectId)) {
      newExpanded.delete(subjectId);
    } else {
      newExpanded.add(subjectId);
    }
    setExpandedSubjects(newExpanded);
  };

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const toggleSubsection = (subsectionId: string) => {
    const newExpanded = new Set(expandedSubsections);
    if (newExpanded.has(subsectionId)) {
      newExpanded.delete(subsectionId);
    } else {
      newExpanded.add(subsectionId);
    }
    setExpandedSubsections(newExpanded);
  };

  const expandAll = () => {
    const allSubjectIds = new Set(subjects.map(s => s.id));
    const allSectionIds = new Set(subjects.flatMap(s => s.sections.map(sec => sec.id)));
    const allSubsectionIds = new Set(subjects.flatMap(s => 
      s.sections.flatMap(sec => 
        Array.isArray(sec.subtopics) && sec.subtopics.length > 0 && typeof sec.subtopics[0] === 'object'
          ? (sec.subtopics as SyllabusSubsection[]).map(sub => sub.id)
          : []
      )
    ));
    setExpandedSubjects(allSubjectIds);
    setExpandedSections(allSectionIds);
    setExpandedSubsections(allSubsectionIds);
  };

  const collapseAll = () => {
    setExpandedSubjects(new Set());
    setExpandedSections(new Set());
    setExpandedSubsections(new Set());
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Detailed Syllabus - {examType}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Comprehensive breakdown of all subjects and topics
              </p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={expandAll}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
            >
              Collapse All
            </button>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-medium text-blue-900 dark:text-blue-100">
                How to use this syllabus
              </h3>
              <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                This detailed syllabus provides a comprehensive breakdown of all topics covered in {examType}. 
                Each subject is divided into sections, and each section contains specific subtopics. 
                Use this as a reference to understand the depth and breadth of topics you need to cover.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm"
          >
            <button
              onClick={() => toggleSubject(subject.id)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-lg"
            >
              <div className="flex items-center space-x-3">
                {expandedSubjects.has(subject.id) ? (
                  <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                )}
                <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {subject.name}
                </h2>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {subject.sections.length} section{subject.sections.length !== 1 ? 's' : ''}
              </span>
            </button>

            {expandedSubjects.has(subject.id) && (
              <div className="px-6 pb-4 border-t border-gray-200 dark:border-gray-700">
                <div className="pt-4 space-y-3">
                  {subject.sections.map((section) => (
                    <div
                      key={section.id}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
                    >
                      <button
                        onClick={() => toggleSection(section.id)}
                        className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          {expandedSections.has(section.id) ? (
                            <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                          )}
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {section.title}
                          </h3>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {Array.isArray(section.subtopics) && section.subtopics.length > 0 && typeof section.subtopics[0] === 'object'
                            ? (section.subtopics as SyllabusSubsection[]).length + ' section' + ((section.subtopics as SyllabusSubsection[]).length !== 1 ? 's' : '')
                            : section.subtopics.length + ' topic' + (section.subtopics.length !== 1 ? 's' : '')
                          }
                        </span>
                      </button>

                      {expandedSections.has(section.id) && (
                        <div className="px-4 pb-3">
                          <div className="pt-3 space-y-3">
                            {section.subtopics.map((subtopic, index) => {
                              // Check if subtopic is a subsection object or a string
                              if (typeof subtopic === 'object') {
                                const subsection = subtopic as SyllabusSubsection;
                                return (
                                  <div
                                    key={subsection.id}
                                    className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600"
                                  >
                                    <button
                                      onClick={() => toggleSubsection(subsection.id)}
                                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-lg"
                                    >
                                      <div className="flex items-center space-x-3">
                                        {expandedSubsections.has(subsection.id) ? (
                                          <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                                        ) : (
                                          <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                                        )}
                                        <h4 className="font-medium text-gray-900 dark:text-white">
                                          {subsection.title}
                                        </h4>
                                      </div>
                                      <span className="text-sm text-gray-500 dark:text-gray-400">
                                        {subsection.subtopics.length} topic{subsection.subtopics.length !== 1 ? 's' : ''}
                                      </span>
                                    </button>

                                    {expandedSubsections.has(subsection.id) && (
                                      <div className="px-4 pb-3">
                                        <div className="pt-3 space-y-2">
                                          {subsection.subtopics.map((subSubtopic, subIndex) => (
                                            <div
                                              key={subIndex}
                                              className="flex items-start space-x-3 py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600"
                                            >
                                              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                              <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                                {subSubtopic}
                                              </span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              } else {
                                // Handle string subtopics (for backward compatibility)
                                return (
                                  <div
                                    key={index}
                                    className="flex items-start space-x-3 py-2 px-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-600"
                                  >
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                    <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                      {subtopic}
                                    </span>
                                  </div>
                                );
                              }
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

export default DetailedSyllabus;
