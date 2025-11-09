
import React from 'react';
import { Chat } from '../types';
import { BotIcon, HomeIcon } from './icons';

interface SidebarProps {
  chats: Chat[];
  activeChatId: string;
  onSelectChat: (id: string) => void;
  onGoHome: () => void;
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ chats, activeChatId, onSelectChat, onGoHome, className }) => {
    
    const truncateText = (text: string, length: number) => {
        if (text.length <= length) return text;
        return text.substring(0, length) + '...';
    };

    return (
        <aside className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col ${className}`}>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">Chats</h1>
                <button
                    onClick={onGoHome}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                    aria-label="Go to home page"
                >
                    <HomeIcon className="w-6 h-6 text-gray-600 dark:text-gray-300"/>
                </button>
            </div>
            <div className="flex-grow overflow-y-auto">
                <nav>
                    <ul>
                        {chats.map(chat => (
                            <li key={chat.id}>
                                <button
                                    onClick={() => onSelectChat(chat.id)}
                                    className={`w-full text-left p-4 flex items-center gap-4 transition-colors duration-200 ${
                                        activeChatId === chat.id 
                                        ? 'bg-blue-50 dark:bg-blue-900/50' 
                                        : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'
                                    }`}
                                >
                                    <div className="relative">
                                        <img src={chat.participant.avatarUrl} alt={chat.participant.name} className="w-12 h-12 rounded-full object-cover" />
                                        {chat.participant.isBot && <BotIcon className="absolute bottom-0 right-0 w-5 h-5 text-white bg-blue-600 rounded-full p-0.5" />}
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <div className="flex justify-between items-center">
                                            <h2 className="font-semibold text-gray-800 dark:text-gray-100">{chat.participant.name}</h2>
                                        </div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {truncateText(chat.messages[chat.messages.length - 1]?.text || 'No messages yet', 30)}
                                        </p>
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;
