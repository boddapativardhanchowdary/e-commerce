import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiSearch, FiMoreVertical } from 'react-icons/fi';
import { useAppSelector } from '@/hooks/useStore';
import { selectUser } from '@/store/authSlice';

const CONVERSATIONS = [
  { id: '1', name: 'Alice Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice', lastMessage: 'Is this still available?', time: '2m ago', unread: 2 },
  { id: '2', name: 'Bob Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob', lastMessage: 'Can you offer a discount?', time: '1h ago', unread: 0 },
  { id: '3', name: 'Carol White', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carol', lastMessage: 'Order arrived! Love it ❤️', time: '3h ago', unread: 0 },
  { id: '4', name: 'David Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david', lastMessage: 'When will it ship?', time: '1d ago', unread: 1 },
];

const INITIAL_MESSAGES: Record<string, {id: string; from: 'me'|'them'; text: string; time: string;}[]> = {
  '1': [
    { id: '1', from: 'them', text: 'Hi! Is the Sony headphones still available?', time: '10:30 AM' },
    { id: '2', from: 'me', text: 'Yes, we have 5 units in stock!', time: '10:32 AM' },
    { id: '3', from: 'them', text: 'Great! Can I get it shipped by tomorrow?', time: '10:33 AM' },
  ],
  '2': [{ id: '1', from: 'them', text: 'Can you offer a 10% discount on bulk order?', time: '9:15 AM' }],
  '3': [{ id: '1', from: 'them', text: 'Order arrived! Love it ❤️ Will definitely order again.', time: 'Yesterday' }],
  '4': [{ id: '1', from: 'them', text: 'When will my order ship?', time: 'Yesterday' }],
};

const MessagesPage = () => {
  const user = useAppSelector(selectUser);
  const [selectedConv, setSelectedConv] = useState('1');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, selectedConv]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg = { id: Date.now().toString(), from: 'me' as const, text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => ({ ...prev, [selectedConv]: [...(prev[selectedConv] || []), newMsg] }));
    setInput('');
  };

  const conv = CONVERSATIONS.find(c => c.id === selectedConv)!;
  const currentMessages = messages[selectedConv] || [];
  const filteredConvs = search ? CONVERSATIONS.filter(c => c.name.toLowerCase().includes(search.toLowerCase())) : CONVERSATIONS;

  return (
    <div className="flex h-[calc(100vh-10rem)] gap-0 overflow-hidden rounded-2xl border border-gray-100 dark:border-surface-dark-border">
      {/* Conversations list */}
      <div className="w-72 flex-shrink-0 border-r border-gray-100 dark:border-surface-dark-border bg-white dark:bg-surface-dark-card flex flex-col">
        <div className="p-4 border-b border-gray-100 dark:border-surface-dark-border">
          <h2 className="font-bold text-gray-900 dark:text-white mb-3">Messages</h2>
          <div className="relative">
            <FiSearch size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search conversations..." className="input-field pl-8 text-sm py-2" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredConvs.map(conv => (
            <button key={conv.id} onClick={() => setSelectedConv(conv.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${selectedConv === conv.id ? 'bg-primary-50 dark:bg-primary-950/30 border-r-2 border-primary-500' : 'hover:bg-gray-50 dark:hover:bg-surface-dark-hover'}`}>
              <div className="relative flex-shrink-0">
                <img src={conv.avatar} alt={conv.name} className="w-10 h-10 rounded-full object-cover" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white dark:border-surface-dark-card" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">{conv.name}</p>
                  <span className="text-xs text-gray-400 flex-shrink-0">{conv.time}</span>
                </div>
                <p className="text-xs text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <span className="w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">{conv.unread}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat window */}
      <div className="flex-1 flex flex-col bg-gray-50 dark:bg-surface-dark">
        {/* Header */}
        <div className="px-5 py-3 border-b border-gray-100 dark:border-surface-dark-border bg-white dark:bg-surface-dark-card flex items-center gap-3">
          <img src={conv?.avatar} alt={conv?.name} className="w-9 h-9 rounded-full" />
          <div>
            <p className="font-bold text-gray-900 dark:text-white text-sm">{conv?.name}</p>
            <p className="text-xs text-green-500 font-medium">Online</p>
          </div>
          <button className="ml-auto btn-icon text-gray-500"><FiMoreVertical size={18} /></button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          <AnimatePresence>
            {currentMessages.map(msg => (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm ${msg.from === 'me' ? 'bg-gradient-primary text-white rounded-br-md' : 'bg-white dark:bg-surface-dark-card text-gray-800 dark:text-gray-200 shadow-sm rounded-bl-md'}`}>
                  <p>{msg.text}</p>
                  <p className={`text-xs mt-1 ${msg.from === 'me' ? 'text-white/70' : 'text-gray-400'}`}>{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-5 py-3 bg-white dark:bg-surface-dark-card border-t border-gray-100 dark:border-surface-dark-border flex gap-3">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..." className="input-field flex-1 text-sm" />
          <motion.button whileTap={{ scale: 0.9 }} onClick={sendMessage} className="btn-primary px-4 py-2.5">
            <FiSend size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
