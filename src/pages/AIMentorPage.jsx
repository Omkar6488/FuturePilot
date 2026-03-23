import { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { mentorMockResponses, mentorSuggestions } from '../data/mockData';

function AIMentorPage() {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Welcome aboard. Ask me anything about your career route.' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const aiReply = mentorMockResponses[messages.length % mentorMockResponses.length];
    setMessages((prev) => [...prev, { sender: 'you', text }, { sender: 'ai', text: aiReply }]);
    setInput('');
  };

  return (
    <div className="grid gap-4 pb-6 lg:grid-cols-12">
      <Card className="lg:col-span-8" title="AI Mentor Console" actions={<span className="text-[11px] text-muted">Mock Mode</span>}>
        <div className="mt-1 h-[430px] space-y-2 overflow-y-auto rounded-md border border-[#2A3B57] bg-[#0B1220] p-3">
          {messages.map((message, index) => (
            <div
              key={`${message.sender}-${index}`}
              className={`max-w-[90%] rounded-md border px-3 py-2 text-sm ${
                message.sender === 'you'
                  ? 'ml-auto border-accent/45 bg-accent/15 text-text'
                  : 'border-[#2A3B57] bg-[#111B2E] text-muted'
              }`}
            >
              {message.text}
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <input
            className="flex-1 rounded-md border border-[#2A3B57] bg-[#0B1220] px-3 py-2.5 text-sm outline-none transition focus:border-accent/70"
            placeholder="Ask your mentor..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && sendMessage(input)}
          />
          <Button onClick={() => sendMessage(input)}>Send</Button>
        </div>
      </Card>

      <Card className="lg:col-span-4" title="Prompt Library" actions={<span className="text-[11px] text-muted">Quick Insert</span>}>
        <div className="mt-4 space-y-2">
          {mentorSuggestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => sendMessage(question)}
              className="w-full rounded-md border border-[#2A3B57] bg-[#0B1220] px-3 py-2 text-left text-sm text-muted transition hover:border-accent/45 hover:text-text"
            >
              {question}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default AIMentorPage;
