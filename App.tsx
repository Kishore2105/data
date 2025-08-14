import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import KanbanBoard from './components/KanbanBoard';
import ChatPanel from './components/ChatPanel';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleChat = () => setChatOpen(!chatOpen);

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out fixed lg:relative z-30 h-full`}>
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <TopBar onSidebarToggle={toggleSidebar} onChatToggle={toggleChat} />
        
        {/* Main Panel */}
        <div className="flex-1 flex min-h-0">
          {/* Kanban Board */}
          <div className="flex-1 min-w-0">
            <KanbanBoard />
          </div>
          
          {/* Chat Panel */}
          <div className={`${chatOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out fixed lg:relative right-0 z-20 h-full`}>
            <ChatPanel isOpen={chatOpen} onClose={toggleChat} />
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {(sidebarOpen || chatOpen) && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => {
            setSidebarOpen(false);
            setChatOpen(false);
          }}
        />
      )}
    </div>
  );
}

export default App;