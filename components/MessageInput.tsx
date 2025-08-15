
import React, { useState, useRef, useEffect, useCallback } from 'react';
import SendIcon from './icons/SendIcon';

interface MessageInputProps {
    onSendMessage: (text: string) => void;
    disabled: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, disabled }) => {
    const [text, setText] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const resizeTextarea = useCallback(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    }, []);

    useEffect(() => {
        resizeTextarea();
    }, [text, resizeTextarea]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (text.trim() && !disabled) {
            onSendMessage(text.trim());
            setText('');
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
        }
    };


    return (
        <form onSubmit={handleSubmit} className="flex items-end space-x-3 bg-[#2d2e30] border border-gray-600 rounded-xl p-2">
            <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-grow bg-transparent text-brand-secondary placeholder-brand-tertiary focus:outline-none resize-none max-h-40 px-2 py-2"
                rows={1}
                disabled={disabled}
            />
            <button
                type="submit"
                disabled={disabled || !text.trim()}
                className="w-10 h-10 flex-shrink-0 bg-brand-primary rounded-lg flex items-center justify-center disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-300 transition-colors duration-200"
            >
                <SendIcon />
            </button>
        </form>
    );
};

export default MessageInput;
