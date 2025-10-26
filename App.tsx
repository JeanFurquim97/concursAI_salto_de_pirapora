
import React, { useState, useCallback } from 'react';
import { STUDY_PLAN } from './constants';
import { generateTopicContent } from './services/geminiService';
import SubjectCard from './components/SubjectCard';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    content: '',
    isLoading: false,
  });

  const handleGenerateContent = useCallback(async (topic: string, subject: string, category: string) => {
    setModalState({
      isOpen: true,
      title: topic,
      content: '',
      isLoading: true,
    });

    const generatedContent = await generateTopicContent(topic, subject, category);

    setModalState({
      isOpen: true,
      title: topic,
      content: generatedContent,
      isLoading: false,
    });
  }, []);
  
  const closeModal = useCallback(() => {
    setModalState(prevState => ({ ...prevState, isOpen: false }));
  }, []);


  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            Plano de Estudos com IA
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Marque os tópicos estudados e use a IA para gerar explicações detalhadas sobre qualquer assunto.
          </p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STUDY_PLAN.map((subject) => (
            <SubjectCard 
              key={subject.id} 
              subject={subject} 
              onGenerateContent={handleGenerateContent} 
            />
          ))}
        </main>
      </div>

      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        content={modalState.content}
        isLoading={modalState.isLoading}
      />
    </div>
  );
};

export default App;
