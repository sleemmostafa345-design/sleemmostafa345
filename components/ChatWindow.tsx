
import React, { useEffect, useRef } from 'react';
import { type Message } from '../types';
import ChatMessage from './ChatMessage';
import MessageInput from './MessageInput';
import LoadingIcon from './icons/LoadingIcon';

interface ChatWindowProps {
    messages: Message[];
    isLoading: boolean;
    onSendMessage: (text: string) => void;
    error: string | null;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, onSendMessage, error }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="w-full max-w-4xl h-[85vh] flex flex-col bg-brand-surface rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
            <div className="flex-grow p-6 overflow-y-auto">
                <div className="flex flex-col space-y-4">
                    {messages.map((msg, index) => (
                        <ChatMessage key={index} message={msg} />
                    ))}
                    {isLoading && messages[messages.length - 1]?.role === 'user' && (
                       <div className="flex justify-start items-end space-x-3">
                           <div className="w-10 h-10 flex-shrink-0"></div>
                           <div className="bg-gray-700 p-3 rounded-lg flex items-center space-x-2">
                               <LoadingIcon />
                               <span className="text-brand-tertiary">AI is thinking...</span>
                           </div>
                       </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            <div className="p-4 border-t border-gray-700">
                {error && <p className="mb-2 text-center text-red-400">{error}</p>}
                <MessageInput onSendMessage={onSendMessage} disabled={isLoading} />
            </div>
        </div>
    );
};

export default ChatWindow;
