
import React, { useState, useRef, useEffect } from 'react';
import { Chat, AuthorType, Message } from '../types';
import { SendIcon, BackIcon } from './icons';

interface ChatWindowProps {
  chat: Chat | undefined;
  onSendMessage: (chatId: string, text: string) => void;
  isBotTyping: boolean;
  onBack: () => void;
}

const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.author === AuthorType.USER;
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs md:max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl ${
          isUser 
          ? 'bg-blue-600 text-white rounded-br-none' 
          : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'
      }`}>
        <p className="text-sm leading-relaxed">{message.text}</p>
      </div>
    </div>
  );
};

const ChatInput: React.FC<{ onSend: (text: string) => void, disabled: boolean }> = ({ onSend, disabled }) => {
    const [text, setText] = useState('');
    const textAreaRef = useRef<HTMLTextAreaElement>(null);

    const handleSend = () => {
        if (text.trim()) {
            onSend(text.trim());
            setText('');
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    useEffect(() => {
        if (textAreaRef.current) {
            textAreaRef.current.style.height = 'auto';
            textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
        }
    }, [text]);

    return (
        <div className="bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-4">
            <textarea
                ref={textAreaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none max-h-40 text-gray-800 dark:text-gray-200"
                rows={1}
                disabled={disabled}
            />
            <button
                onClick={handleSend}
                disabled={disabled || !text.trim()}
                className="p-3 bg-blue-600 text-white rounded-full disabled:bg-blue-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
            >
                <SendIcon className="w-6 h-6"/>
            </button>
        </div>
    );
};

const ChatWindow: React.FC<ChatWindowProps> = ({ chat, onSendMessage, isBotTyping, onBack }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat?.messages, isBotTyping]);

  if (!chat) {
    return (
      <div className="hidden md:flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900">
        <p>Select a chat to start messaging</p>
      </div>
    );
  }

  const handleSend = (text: string) => {
    onSendMessage(chat.id, text);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900">
      <header className="flex items-center p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <button onClick={onBack} className="md:hidden mr-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
          <BackIcon className="w-6 h-6 text-gray-600 dark:text-gray-300"/>
        </button>
        <img src={chat.participant.avatarUrl} alt={chat.participant.name} className="w-10 h-10 rounded-full object-cover mr-4" />
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{chat.participant.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{chat.participant.description}</p>
        </div>
      </header>

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="space-y-6">
            {chat.messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
            ))}
            {isBotTyping && (
                <div className="flex items-end gap-2 justify-start">
                    <div className="max-w-xs px-4 py-3 rounded-2xl bg-gray-200 dark:bg-gray-700 rounded-bl-none">
                        <div className="flex items-center justify-center space-x-1">
                          <span className="w-2 h-2 bg-gray-500 dark:bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                          <span className="w-2 h-2 bg-gray-500 dark:bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                          <span className="w-2 h-2 bg-gray-500 dark:bg-gray-400 rounded-full animate-bounce"></span>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>
      </main>

      <ChatInput onSend={handleSend} disabled={isBotTyping && chat.participant.isBot} />
    </div>
  );
};

export default ChatWindow;
