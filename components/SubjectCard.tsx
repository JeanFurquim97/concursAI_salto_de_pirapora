
import React, { useState, useMemo } from 'react';
import type { Subject } from '../types';
import { FaChevronDown } from 'react-icons/fa';
import TopicItem from './TopicItem';
import { useStudyStore } from '../store/useStudyStore';

interface SubjectCardProps {
  subject: Subject;
  onGenerateContent: (topic: string, subjectName: string, categoryName: string) => void;
}

const CategoryAccordion: React.FC<{
    categoryName: string;
    children: React.ReactNode;
}> = ({ categoryName, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-gray-800 rounded-lg">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 text-left font-semibold text-lg text-indigo-400 hover:bg-gray-700/50 rounded-t-lg transition-colors"
            >
                <span>{categoryName}</span>
                                <FaChevronDown
                    className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="p-4 space-y-2">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};


const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onGenerateContent }) => {
  const { completedTopics } = useStudyStore();

  const { totalTopics, completedTopicsCount } = useMemo(() => {
    let total = 0;
    let completed = 0;
    subject.categories.forEach(category => {
      total += category.topics.length;
      category.topics.forEach((topic, index) => {
        const topicId = `${subject.id}-${category.id}-${index}`;
        if (completedTopics.has(topicId)) {
          completed++;
        }
      });
    });
    return { totalTopics: total, completedTopicsCount: completed };
  }, [subject, completedTopics]);

  const progressPercentage = totalTopics > 0 ? (completedTopicsCount / totalTopics) * 100 : 0;

  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl shadow-lg p-6 space-y-6">
      <div className="border-b border-gray-700 pb-4">
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-white tracking-wide">{subject.name}</h2>
            <span className="text-sm font-medium text-gray-400">{`${completedTopicsCount} / ${totalTopics}`}</span>
        </div>
        <p className="text-sm text-gray-400 mb-4">{subject.program}</p>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div 
                className="bg-indigo-500 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercentage}%` }}
            ></div>
        </div>
      </div>
      <div className="space-y-4">
        {subject.categories.map((category) => (
          <CategoryAccordion key={category.id} categoryName={category.name}>
            {category.topics.map((topic, index) => (
              <TopicItem
                key={index}
                topic={topic}
                topicId={`${subject.id}-${category.id}-${index}`}
                onGenerate={() => onGenerateContent(topic, subject.name, category.name)}
              />
            ))}
          </CategoryAccordion>
        ))}
      </div>
    </div>
  );
};

export default SubjectCard;
