import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiMessageSquare, FiSend, FiX } from 'react-icons/fi';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: Date;
}

const AIChat: React.FC = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: t('welcome') + '! ' + t('help') + ' with your service application.',
            sender: 'ai',
            timestamp: new Date(),
        },
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputMessage,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);

        try {
            // Simulate AI response for now - replace with actual AI API call
            const aiResponse = await getAIResponse(inputMessage);
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: aiResponse,
                sender: 'ai',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            console.error('Error getting AI response:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: 'Sorry, I encountered an error. Please try again.',
                sender: 'ai',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const getAIResponse = async (userInput: string): Promise<string> => {
        // TODO: Integrate with Hugging Face or other free AI service
        // For now, return a simple response based on keywords
        const lowerInput = userInput.toLowerCase();

        if (lowerInput.includes('form') || lowerInput.includes('application')) {
            return 'I can help you fill out the service application form. What specific service are you applying for?';
        } else if (lowerInput.includes('help') || lowerInput.includes('guide')) {
            return "I'm here to guide you through the service application process. You can ask me about any step or requirement.";
        } else {
            return "I'm your AI assistant for service applications. How can I help you today?";
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed right-4 bottom-4 z-50 rounded-full bg-[#1A3A6C] p-4 text-white shadow-lg transition-colors duration-200 hover:bg-[#2C5EA0]"
                aria-label="Toggle AI Chat"
            >
                {isOpen ? <FiX size={24} /> : <FiMessageSquare size={24} />}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed right-4 bottom-20 z-40 flex h-96 w-80 flex-col rounded-lg border border-gray-200 bg-white shadow-xl">
                    {/* Header */}
                    <div className="rounded-t-lg bg-[#1A3A6C] p-4 text-white">
                        <h3 className="font-semibold">{t('chat')}</h3>
                        <p className="text-sm opacity-90">{t('online')}</p>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 space-y-3 overflow-y-auto p-4">
                        {messages.map((message) => (
                            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-xs rounded-lg px-3 py-2 text-sm ${
                                        message.sender === 'user' ? 'bg-[#1A3A6C] text-white' : 'bg-gray-100 text-gray-800'
                                    }`}
                                >
                                    {message.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-800">
                                    <div className="flex space-x-1">
                                        <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></div>
                                        <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="border-t border-gray-200 p-4">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder={t('type_message')}
                                className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C] focus:outline-none"
                                disabled={isLoading}
                            />
                            <button
                                onClick={handleSendMessage}
                                disabled={isLoading || !inputMessage.trim()}
                                className="rounded-md bg-[#1A3A6C] p-2 text-white transition-colors duration-200 hover:bg-[#2C5EA0] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <FiSend size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AIChat;
