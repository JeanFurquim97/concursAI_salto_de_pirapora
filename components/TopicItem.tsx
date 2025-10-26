
import React from 'react';
import { useStudyStore } from '../store/useStudyStore';
import { FaLightbulb } from 'react-icons/fa6';

interface TopicItemProps {
  topic: string;
  topicId: string;
  onGenerate: () => void;
}

const TopicItem: React.FC<TopicItemProps> = ({ topic, topicId, onGenerate }) => {
  const { toggleTopic, isCompleted } = useStudyStore();
  const completed = isCompleted(topicId);

  return (
    <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg group transition-all duration-300 hover:bg-gray-700/80 hover:scale-[1.02]">
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <input
          type="checkbox"
          id={topicId}
          checked={completed}
          onChange={() => toggleTopic(topicId)}
          className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-indigo-500 focus:ring-indigo-500 focus:ring-2 cursor-pointer"
        />
        <label
          htmlFor={topicId}
          className={`flex-1 text-gray-300 cursor-pointer truncate ${completed ? 'line-through text-gray-500' : ''}`}
        >
          {topic}
        </label>
      </div>
      <button
        onClick={onGenerate}
        className="flex items-center space-x-2 bg-indigo-600 text-white px-3 py-1.5 rounded-md text-sm font-semibold hover:bg-indigo-500 transition-all duration-200 transform opacity-0 group-hover:opacity-100 md:opacity-100 focus:opacity-100 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        aria-label={`Gerar conteúdo para ${topic}`}
      >
                <FaLightbulb className="w-4 h-4" />
        <span className="hidden sm:inline">Explorar</span>
      </button>
    </div>
  );
};

export default TopicItem;
