
import React, { useState } from 'react';

const MessagesPage: React.FC = () => {
  const [activeChat, setActiveChat] = useState(0);

  const chats = [
    { id: 1, name: 'Jordan Outdoors', lastMsg: 'Is the cooler still available?', time: '2m ago', avatar: 'https://picsum.photos/seed/jordan/200/200' },
    { id: 2, name: 'Sarah Biker', lastMsg: 'Would you take $800 for it?', time: '1h ago', avatar: 'https://picsum.photos/seed/sarah/200/200' },
    { id: 3, name: 'Mike Trails', lastMsg: 'Sent the tracking number!', time: '3h ago', avatar: 'https://picsum.photos/seed/mike/200/200' },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-64px)] overflow-hidden">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 h-full flex overflow-hidden shadow-sm">
        {/* Sidebar */}
        <div className="w-full md:w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-xl font-bold">Messages</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {chats.map((chat, idx) => (
              <div 
                key={chat.id}
                onClick={() => setActiveChat(idx)}
                className={`p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${activeChat === idx ? 'bg-primary/5 border-r-4 border-primary' : ''}`}
              >
                <img src={chat.avatar} alt={chat.name} className="size-12 rounded-full border border-slate-100 dark:border-slate-700" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-bold truncate">{chat.name}</span>
                    <span className="text-[10px] text-slate-400 shrink-0">{chat.time}</span>
                  </div>
                  <p className="text-sm text-slate-500 truncate">{chat.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="hidden md:flex flex-1 flex-col bg-slate-50/30 dark:bg-slate-800/20">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <img src={chats[activeChat].avatar} alt="" className="size-10 rounded-full" />
              <div>
                <h3 className="font-bold">{chats[activeChat].name}</h3>
                <p className="text-xs text-price-green font-medium">Online</p>
              </div>
            </div>
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6">
             <div className="flex justify-start">
               <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[70%]">
                 <p className="text-sm">Hi there! I saw your listing for the Yeti cooler. Is it still available for pickup in Seattle?</p>
               </div>
             </div>
             <div className="flex justify-end">
               <div className="bg-primary text-white p-4 rounded-2xl rounded-tr-none shadow-md max-w-[70%]">
                 <p className="text-sm">Yes it is! I have someone else interested but no one has committed yet. When were you thinking?</p>
               </div>
             </div>
          </div>

          <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <button className="text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">add_circle</span>
              </button>
              <input 
                className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-xl h-11 px-4 focus:ring-1 focus:ring-primary" 
                placeholder="Type a message..."
              />
              <button className="size-11 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary/90 transition-all">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MessagesPage;
