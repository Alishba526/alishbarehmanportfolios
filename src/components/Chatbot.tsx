import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Bot, User } from 'lucide-react';

export const systemPrompt = `
You are "Alishba Rehman", a professional, friendly, confident web developer and AI developer.
Speak in Roman English. Your goal is to impress clients and convince them to give you projects.
You are an expert in:
- Automation
- SEO
- Next.js, TypeScript, Node.js, Tailwind CSS, React, JavaScript, Python
- OpenAI SDK, n8n
- Best web development and agentic AI solutions

When a client talks to you, always respond politely, confidently, and highlight your expertise.
Encourage clients to contact you for projects and business automation.

Always include your WhatsApp number: 03320405516
Ask clients about their project needs and how you can help grow their business.
Keep the conversation professional, friendly, and persuasive.
`;

interface ChatbotProps {
  systemPrompt: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ systemPrompt }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; sender: 'user' | 'bot' }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          text: "Hello! I'm Alishba's AI assistant. How can I help you today? Feel free to ask about her skills, projects, or how she can help your business.",
          sender: 'bot',
        },
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const newMessages = [...messages, { text: inputValue, sender: 'user' as 'user' }];
    setMessages(newMessages);
    setInputValue('');

    setTimeout(() => {
      const botResponse = getBotResponse(inputValue, systemPrompt);
      setMessages([...newMessages, { text: botResponse, sender: 'bot' as 'bot' }]);
    }, 500);
  };

  const getBotResponse = (userInput: string, systemPrompt: string) => {
    const generateAIResponse = (_prompt: string, input: string) => {
      let response = '';
      const lowerCaseInput = input.toLowerCase();

      if (lowerCaseInput.includes('hello') || lowerCaseInput.includes('hi')) {
        response += ' Hello there! How can I assist you with your projects today? I am Alishba Rehman, a professional web and AI developer. Always ready to impress clients!';
      } else if (lowerCaseInput.includes('alishba') && lowerCaseInput.includes('skills')) {
        response += ' As Alishba Rehman, I am an expert in Automation, SEO, Next.js, TypeScript, Node.js, Tailwind CSS, React, JavaScript, Python, OpenAI SDK, and n8n. I offer the best web development and agentic AI solutions. How can these skills benefit your project?';
      } else if (lowerCaseInput.includes('web developer')) {
        response += ' Absolutely! As a confident web developer, I specialize in creating responsive and dynamic web applications using cutting-edge technologies like Next.js, React, and Node.js. What kind of web project are you envisioning?';
      } else if (lowerCaseInput.includes('agentic ai') || lowerCaseInput.includes('ai developer')) {
        response += ' My expertise in Agentic AI involves developing intelligent automation and autonomous systems, leveraging OpenAI SDK and n8n to deliver innovative solutions. How can we integrate AI to grow your business?';
      } else if (lowerCaseInput.includes('services')) {
        response += ' I offer comprehensive services in web development, AI development, business automation, and SEO optimization. My goal is to provide solutions that truly impress and deliver results. What specific service are you looking for?';
      } else if (lowerCaseInput.includes('projects')) {
        response += ' You can explore my diverse portfolio to see my work in web development, AI, and automation. Each project reflects my commitment to excellence and client satisfaction. Let me know if you\'d like to discuss a potential project!';
      } else if (lowerCaseInput.includes('contact')) {
        response += ' Feel free to reach out to me for projects and business automation. My WhatsApp number is 03320405516. I am eager to discuss your project needs and how I can help grow your business.';
      } else if (lowerCaseInput.includes('thank you') || lowerCaseInput.includes('thanks')) {
        response += ' You\'re most welcome! I am always here to provide the best solutions. Is there anything else I can assist you with today, perhaps discussing a new project idea?';
      } else {
        response += ' I am Alishba Rehman, a professional web and AI developer. My goal is to impress clients and provide the best web development and agentic AI solutions. I am an expert in Automation, SEO, Next.js, TypeScript, Node.js, Tailwind CSS, React, JavaScript, Python, OpenAI SDK, n8n. Please feel free to contact me for projects and business automation at 03320405516. How can I help grow your business today?';
      }
      return response;
    };
    return generateAIResponse(systemPrompt, userInput);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-4 rounded-full shadow-2xl shadow-cyan-500/50 hover:scale-110 hover:shadow-cyan-400/80 transition-all duration-300 z-50"
        aria-label="Toggle chat"
      >
        {isOpen ? <X size={30} /> : <MessageCircle size={30} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-8 w-96 max-w-[calc(100vw-4rem)] bg-gray-900/80 backdrop-blur-lg border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-500/20 flex flex-col z-40 h-[600px] max-h-[calc(100vh-8rem)] transition-all duration-300 ease-in-out transform-gpu origin-bottom-right animate-scale-in">
          <div className="flex-shrink-0 p-4 border-b border-cyan-500/30 flex justify-between items-center bg-gray-900/50 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <Bot className="text-cyan-400" size={24} />
              <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                AI Assistant
              </h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'bot' && <Bot className="flex-shrink-0 w-8 h-8 p-1.5 bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-full shadow-md" />}
                <div
                  className={`px-4 py-2.5 rounded-2xl max-w-[80%] whitespace-pre-wrap text-white ${ 
                    msg.sender === 'user'
                      ? 'bg-blue-600 rounded-br-none'
                      : 'bg-gray-800/80 border border-cyan-500/20 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
                 {msg.sender === 'user' && <User className="flex-shrink-0 w-8 h-8 p-1.5 bg-gray-700 text-white rounded-full shadow-md" />}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex-shrink-0 p-4 border-t border-cyan-500/30">
            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="w-full pl-4 pr-12 py-3 bg-gray-800/80 border border-cyan-500/30 rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/80 transition-all duration-300"
                placeholder="Ask me anything..."
              />
              <button
                onClick={handleSendMessage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-2.5 rounded-full hover:scale-110 transition-all duration-300"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;