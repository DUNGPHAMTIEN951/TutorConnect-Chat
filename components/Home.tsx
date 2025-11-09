
import React from 'react';
import { Chat } from '../types';
import { MessageIcon } from './icons';

interface HomeProps {
  tutors: Chat[];
  onContact: (chatId: string) => void;
}

const TutorCard: React.FC<{ tutorChat: Chat; onContact: (chatId: string) => void }> = ({ tutorChat, onContact }) => {
  const { participant } = tutorChat;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col text-center transition-transform transform hover:-translate-y-2 hover:shadow-2xl">
      <img src={participant.avatarUrl} alt={participant.name} className="w-24 h-24 rounded-full object-cover mb-4 self-center ring-4 ring-blue-300 dark:ring-blue-700" />
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{participant.name}</h3>
      <p className="text-gray-500 dark:text-gray-400 mb-4 flex-grow">{participant.description}</p>
      <button
        onClick={() => onContact(tutorChat.id)}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300"
      >
        <MessageIcon className="w-5 h-5" />
        <span>Message</span>
      </button>
    </div>
  );
};

const Home: React.FC<HomeProps> = ({ tutors, onContact }) => {
  return (
    <div className="h-screen w-screen bg-gray-50 dark:bg-gray-900 overflow-y-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Meet Our Tutors
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Find the perfect expert to guide you on your learning journey.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {tutors.map(tutorChat => (
            <TutorCard key={tutorChat.id} tutorChat={tutorChat} onContact={onContact} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
