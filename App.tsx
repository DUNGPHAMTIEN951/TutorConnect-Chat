import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import Home from './components/Home';
import { CHAT_DATA } from './constants';
import { Chat, Message, AuthorType } from './types';
import { getAiConsultantResponse, sendToolResponse } from './services/geminiService';

const App: React.FC = () => {
    const [chats, setChats] = useState<Chat[]>(CHAT_DATA);
    const [activeChatId, setActiveChatId] = useState<string>('');
    const [isBotTyping, setIsBotTyping] = useState<boolean>(false);
    const [view, setView] = useState<'home' | 'chat'>('home');

    const activeChat = chats.find(c => c.id === activeChatId);

    const showChatWindow = activeChatId !== '';
    
    const handleSelectChat = (id: string) => {
        setActiveChatId(id);
        setView('chat'); 
    };
    
    const handleGoHome = () => {
        setView('home');
        setActiveChatId('');
    };

    const handleContactTutor = (chatId: string) => {
        setActiveChatId(chatId);
        setView('chat');
    };
    
    const findMatchingTutors = (subject: string, expertise: string, minRating: number): Chat | null => {
        const availableTutors = chats.filter(chat => !chat.participant.isBot);
        const foundTutor = availableTutors.find(tutor => {
            const desc = tutor.participant.description?.toLowerCase() || '';
            const subjectMatch = desc.includes(subject.toLowerCase());
            const expertiseMatch = desc.includes(expertise.toLowerCase());
            const ratingRegex = /(\d\.\d)⭐/;
            const match = desc.match(ratingRegex);
            const rating = match ? parseFloat(match[1]) : 0;
            const ratingMatch = rating >= minRating;
            return subjectMatch && expertiseMatch && ratingMatch;
        });
        return foundTutor || null;
    }
    
    const initiateBooking = (tutorId: string, preferredTimes: string) => {
        const tutorName = chats.find(c => c.id === tutorId)?.participant.name || 'the tutor';
        
        const bookingMessage: Message = {
            id: `msg-booking-${Date.now()}`,
            text: `Hello! I was connected via the AI Consultant and would like to request a session. My preferred times are: **${preferredTimes}**. Please let me know if this works for you.`,
            timestamp: new Date().toISOString(),
            author: AuthorType.USER,
        };

        setChats(prevChats =>
            prevChats.map(chat =>
                chat.id === tutorId ? { ...chat, messages: [...chat.messages, bookingMessage] } : chat
            )
        );
        handleContactTutor(tutorId);
        return { success: true, message: `Booking request sent to ${tutorName}.` };
    }

    const handleSendMessage = async (chatId: string, text: string) => {
        const newMessage: Message = {
            id: `msg-user-${Date.now()}`,
            text,
            timestamp: new Date().toISOString(),
            author: AuthorType.USER,
        };

        const updatedChats = chats.map(chat =>
            chat.id === chatId ? { ...chat, messages: [...chat.messages, newMessage] } : chat
        );
        setChats(updatedChats);

        const currentChat = updatedChats.find(c => c.id === chatId);
        if (currentChat && currentChat.participant.isBot) {
            setIsBotTyping(true);
            try {
                let response = await getAiConsultantResponse(text);

                while (response.functionCalls && response.functionCalls.length > 0) {
                    const toolCalls = response.functionCalls;
                    const toolResponses = [];
                    
                    for (const call of toolCalls) {
                        if (call.name === 'findMatchingTutors') {
                            const { subject, expertise, minRating } = call.args;
                            const tutor = findMatchingTutors(subject, expertise, minRating);
                            toolResponses.push({
                                id: call.id,
                                name: call.name,
                                response: { tutor: tutor ? {id: tutor.id, name: tutor.participant.name, description: tutor.participant.description } : null }
                            });
                        } else if (call.name === 'initiateBooking') {
                            const { tutorId, preferredTimes } = call.args;
                            const result = initiateBooking(tutorId, preferredTimes);
                            toolResponses.push({
                                id: call.id,
                                name: call.name,
                                response: result
                            });
                        }
                    }
                    response = await sendToolResponse(toolResponses);
                }
                
                if (response.text) {
                    const botMessage: Message = {
                        id: `msg-bot-${Date.now()}`,
                        text: response.text,
                        timestamp: new Date().toISOString(),
                        author: AuthorType.BOT,
                    };

                    setChats(prevChats =>
                        prevChats.map(chat =>
                            chat.id === chatId ? { ...chat, messages: [...chat.messages, botMessage] } : chat
                        )
                    );
                }
            } catch (error) {
                 console.error("Error processing AI response:", error);
                 const errorMessage: Message = {
                    id: `msg-err-${Date.now()}`,
                    text: "I'm sorry, an error occurred. Please try again.",
                    timestamp: new Date().toISOString(),
                    author: AuthorType.BOT,
                };
                setChats(prevChats =>
                    prevChats.map(chat =>
                        chat.id === chatId ? { ...chat, messages: [...chat.messages, errorMessage] } : chat
                    )
                );
            } finally {
                setIsBotTyping(false);
            }
        }
    };
    
    useEffect(() => {
        if (view === 'chat' && !activeChatId && chats.length > 0) {
            if (window.innerWidth >= 768) {
                setActiveChatId('ai-consultant');
            }
        }
    }, [view, activeChatId, chats]);

    const tutors = chats.filter(chat => !chat.participant.isBot);

    if (view === 'home') {
        return <Home tutors={tutors} onContact={handleContactTutor} />;
    }

    return (
        <div className="h-screen w-screen flex flex-col font-sans text-gray-900 dark:text-gray-100 antialiased">
            <main className="flex-1 flex overflow-hidden">
                <Sidebar
                    chats={chats}
                    activeChatId={activeChatId}
                    onSelectChat={handleSelectChat}
                    onGoHome={handleGoHome}
                    className={`transition-all duration-300 ease-in-out ${showChatWindow ? 'hidden md:flex w-1/3 lg:w-1/4 xl:w-1/5' : 'w-full md:w-1/3 lg:w-1/4 xl:w-1/5 flex'}`}
                />
                <div className={`flex-1 h-full transition-all duration-300 ease-in-out ${!showChatWindow ? 'hidden md:flex' : 'flex'}`}>
                    <ChatWindow
                        chat={activeChat}
                        onSendMessage={handleSendMessage}
                        isBotTyping={isBotTyping}
                        onBack={() => setActiveChatId('')}
                    />
                </div>
            </main>
        </div>
    );
};

export default App;