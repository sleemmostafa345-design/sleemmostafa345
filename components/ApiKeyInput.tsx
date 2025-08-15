
import React, { useState } from 'react';

interface ApiKeyInputProps {
    onSubmit: (apiKey: string) => void;
    error: string | null;
}

const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ onSubmit, error }) => {
    const [key, setKey] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(key);
    };

    return (
        <div className="w-full max-w-md mx-auto bg-brand-surface p-8 rounded-2xl shadow-2xl border border-gray-700">
            <h2 className="text-2xl font-bold text-center text-brand-primary mb-2">Enter Gemini API Key</h2>
            <p className="text-center text-brand-tertiary mb-6">You can get your API key from Google AI Studio.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="apiKey" className="sr-only">API Key</label>
                    <input
                        id="apiKey"
                        type="password"
                        value={key}
                        onChange={(e) => setKey(e.target.value)}
                        placeholder="Enter your API Key here"
                        className="w-full px-4 py-3 bg-[#2d2e30] border border-gray-600 rounded-lg text-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all duration-200"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-brand-primary text-brand-bg font-bold py-3 px-4 rounded-lg hover:bg-blue-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-brand-primary transition-colors duration-200"
                >
                    Start Chat
                </button>
            </form>
            {error && <p className="mt-4 text-center text-red-400">{error}</p>}
        </div>
    );
};

export default ApiKeyInput;
