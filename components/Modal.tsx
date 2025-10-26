
import React, { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import '../styles/markdown.css';
import { marked } from 'marked';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  isLoading: boolean;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, content, isLoading }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!isOpen) return null;

  const parsedContent = isLoading ? '' : marked.parse(content);

  return (
    <div
      className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4 transition-opacity duration-300 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-gray-900/70 border border-gray-700/50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex justify-between items-center p-5 border-b border-gray-700/50 sticky top-0 bg-gray-900/50 backdrop-blur-sm z-10">
          <h2 className="text-xl font-bold text-indigo-400 tracking-wide">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors rounded-full p-2 -mr-2 -mt-2"
            aria-label="Fechar modal"
          >
            <FaTimes className="h-6 w-6" />
          </button>
        </header>
        <main className="p-6 overflow-y-auto custom-scrollbar">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center space-y-6 min-h-[400px]">
              <div className="w-16 h-16 border-4 border-indigo-500 border-dashed rounded-full animate-spin-slow"></div>
              <p className="text-lg text-gray-300">Gerando conteúdo com IA... Por favor, aguarde.</p>
            </div>
          ) : (
            <div
              className="markdown-content"
              dangerouslySetInnerHTML={{ __html: parsedContent }}
            />
          )}
        </main>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        @keyframes spin-slow {
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 2s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #6366f1; /* indigo-500 */
          border-radius: 10px;
          border: 2px solid transparent;
          background-clip: content-box;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #4f46e5; /* indigo-600 */
        }
      `}</style>
    </div>
  );
};

export default Modal;
