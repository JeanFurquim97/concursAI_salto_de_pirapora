
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface StudyState {
  completedTopics: Set<string>;
  toggleTopic: (topicId: string) => void;
  isCompleted: (topicId: string) => boolean;
}

export const useStudyStore = create<StudyState>()(
  persist(
    (set, get) => ({
      completedTopics: new Set(),
      toggleTopic: (topicId) => set((state) => {
        const newCompletedTopics = new Set(state.completedTopics);
        if (newCompletedTopics.has(topicId)) {
          newCompletedTopics.delete(topicId);
        } else {
          newCompletedTopics.add(topicId);
        }
        return { completedTopics: newCompletedTopics };
      }),
      isCompleted: (topicId) => get().completedTopics.has(topicId),
    }),
    {
      name: 'study-progress-storage',
      storage: createJSONStorage(() => localStorage, {
        reviver: (key, value) => {
          if (key === 'completedTopics' && Array.isArray(value)) {
            return new Set(value);
          }
          return value;
        },
        replacer: (key, value) => {
          if (key === 'completedTopics' && value instanceof Set) {
            return Array.from(value);
          }
          return value;
        },
      }),
    }
  )
);
