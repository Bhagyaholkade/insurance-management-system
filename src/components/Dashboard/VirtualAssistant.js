import React, { useState, useRef, useEffect } from 'react';
import Icon from '../ui/Icon';

const VirtualAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      from: 'bot', 
      text: "Hello! I'm your virtual assistant. How can I help you with your insurance needs today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = {
      id: messages.length + 1,
      from: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(input);
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        from: 'bot',
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  const generateBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('policy') || input.includes('cover')) {
      return "You can view your current policies in the 'My Policies' section or explore new ones under 'Find Policies'. Would you like me to show you our most popular policies?";
    } else if (input.includes('claim')) {
      return "I can help with claims! You can file a new claim or check the status of existing claims from the 'My Claims' page. For claim assistance, you'll need your policy number and incident details.";
    } else if (input.includes('premium') || input.includes('payment')) {
      return "Your premium due dates are listed with each policy. You can make payments through the dashboard. We accept credit cards, bank transfers, and digital wallets.";
    } else if (input.includes('help') || input.includes('support')) {
      return "I'm here to help! You can contact our support team at support@insurepro.com or call 1-800-INS-PRO. Our business hours are Mon-Fri, 9AM-6PM.";
    } else {
      return "I'm here to assist with policy information, claims, payments, and general support. Feel free to ask me anything about your insurance needs!";
    }
  };

  const quickActions = [
    { text: 'View my policies', prompt: 'Show me my current policies' },
    { text: 'File a claim', prompt: 'I want to file a new claim' },
    { text: 'Payment options', prompt: 'How can I make a payment?' },
    { text: 'Contact support', prompt: 'I need to contact customer support' }
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover-lift z-50 animate-bounce"
      >
        <Icon name="messageCircle" className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-t-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-full">
              <Icon name="messageCircle" className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">Virtual Assistant</h3>
              <p className="text-indigo-100 text-sm">Online • Ready to help</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-indigo-200 transition-colors"
          >
            <Icon name="xCircle" className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.from === 'bot' ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-xs rounded-2xl p-3 ${
                message.from === 'bot'
                  ? 'bg-white border border-gray-200 rounded-bl-none'
                  : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-br-none'
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <p className={`text-xs mt-1 ${message.from === 'bot' ? 'text-gray-500' : 'text-indigo-100'}`}>
                {message.time}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length <= 2 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-500 mb-2">Quick actions:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => setInput(action.prompt)}
                className="bg-white border border-gray-200 text-xs px-3 py-1 rounded-full hover:bg-gray-50 transition-colors"
              >
                {action.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <button
            onClick={handleSend}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Icon name="messageCircle" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VirtualAssistant;