
import React from 'react';
import { type Message, Role } from '../types';
import UserIcon from './icons/UserIcon';
import BotIcon from './icons/BotIcon';

interface ChatMessageProps {
    message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
    const isUser = message.role === Role.USER;

    // A very basic markdown-to-html converter
    const formatText = (text: string) => {
        let html = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
            .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
            .replace(/`([^`]+)`/g, '<code class="bg-gray-800 text-yellow-300 rounded px-1 py-0.5 font-mono">$1</code>') // Inline code
            .replace(/\n/g, '<br />'); // Newlines
        return { __html: html };
    };

    return (
        <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {!isUser && (
                <div className="w-10 h-10 flex-shrink-0 bg-gray-700 rounded-full flex items-center justify-center">
                    <BotIcon />
                </div>
            )}

            <div
                className={`max-w-xl p-4 rounded-2xl ${
                    isUser
                        ? 'bg-brand-primary text-brand-bg rounded-br-none'
                        : 'bg-gray-700 text-brand-secondary rounded-bl-none'
                }`}
            >
                <div className="prose prose-invert" dangerouslySetInnerHTML={formatText(message.text)} />
            </div>

            {isUser && (
                <div className="w-10 h-10 flex-shrink-0 bg-gray-700 rounded-full flex items-center justify-center">
                    <UserIcon />
                </div>
            )}
        </div>
    );
};

export default ChatMessage;
