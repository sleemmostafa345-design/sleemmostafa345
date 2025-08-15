
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { type Message, Role } from './types';
import ApiKeyInput from './components/ApiKeyInput';
import ChatWindow from './components/ChatWindow';

const App: React.FC = () => {
    const [apiKey, setApiKey] = useState<string>('');
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleApiKeySubmit = useCallback((key: string) => {
        if (!key.trim()) {
            setError("API Key cannot be empty.");
            return;
        }
        try {
            const ai = new GoogleGenAI({ apiKey: key });
            const newChat = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: 'You are a helpful and friendly AI assistant. Your responses should be informative and well-formatted using markdown.',
                },
            });
            setApiKey(key);
            setChat(newChat);
            setMessages([]);
            setError(null);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred. Please check your API key.");
        }
    }, []);

    const handleSendMessage = useCallback(async (text: string) => {
        if (!chat) return;

        const userMessage: Message = { role: Role.USER, text };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);
        setError(null);

        try {
            const result = await chat.sendMessageStream({ message: text });
            
            let modelResponse = '';
            setMessages(prev => [...prev, { role: Role.MODEL, text: modelResponse }]);

            for await (const chunk of result) {
                modelResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = { role: Role.MODEL, text: modelResponse };
                    return newMessages;
                });
            }
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : "An error occurred while sending the message.";
            setError(`Error: ${errorMessage}. Please check your API key and network connection.`);
            setMessages(prev => prev.filter(msg => msg !== userMessage));
        } finally {
            setIsLoading(false);
        }
    }, [chat]);
    
    const handleReset = () => {
        setApiKey('');
        setChat(null);
        setMessages([]);
        setError(null);
        setIsLoading(false);
    }

    return (
        <main className="bg-brand-bg text-brand-secondary min-h-screen flex flex-col font-sans">
            <header className="w-full p-4 flex justify-between items-center border-b border-brand-surface">
                <h1 className="text-xl font-bold text-brand-primary">Gemini AI Chat</h1>
                {apiKey && (
                    <button 
                        onClick={handleReset} 
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Reset API Key
                    </button>
                )}
            </header>
            <div className="flex-grow flex items-center justify-center p-4">
                {!chat ? (
                    <ApiKeyInput onSubmit={handleApiKeySubmit} error={error} />
                ) : (
                    <ChatWindow
                        messages={messages}
                        isLoading={isLoading}
                        onSendMessage={handleSendMessage}
                        error={error}
                    />
                )}
            </div>
        </main>
    );
};

export default App;
