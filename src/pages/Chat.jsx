import React from 'react';
import ChatInterface from '../components/Chat/ChatInterface';
import DataSummary from '../components/DataSummary/DataSummary';
import DynamicPlanning from '../components/Planning/DynamicPlanning';
import DebugPanel from '../components/DebugPanel';

const Chat = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background-subtle via-background-pure to-secondary-blue-pale">
      {/* Main Container with Enhanced Styling */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">

          {/* Chat Interface - Enhanced Card */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 to-accent-blue-bright/5 rounded-3xl transform rotate-1"></div>

              {/* Main chat container */}
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-card-financial border border-white/50 p-2">
                <div className="bg-white rounded-2xl shadow-card overflow-hidden h-[650px] lg:h-[700px]">
                  <ChatInterface />
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Planning - Enhanced Sidebar */}
          <div className="lg:col-span-1">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-green/5 to-accent-green-light/5 rounded-3xl transform -rotate-1"></div>

              {/* Main planning container */}
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-card-financial border border-white/50 p-2">
                <div className="bg-white rounded-2xl shadow-card overflow-hidden max-h-[700px] overflow-y-auto">
                  <div className="p-1">
                    <DynamicPlanning />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Summary Section - Full Width Enhanced */}
        <div className="mb-8">
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-secondary-blue-pale via-background-pure to-accent-green-light/10 rounded-3xl transform rotate-0.5"></div>

            {/* Main summary container */}
            <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-card-financial border border-white/50 p-3">
              <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <DataSummary />
              </div>
            </div>
          </div>
        </div>

        {/* Debug Panel - Subtle Integration */}
        <div className="mt-12 opacity-75 hover:opacity-100 transition-opacity duration-300">
          <DebugPanel />
        </div>
      </div>

      {/* Floating Elements for Visual Interest */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-gradient-to-br from-accent-blue-bright/20 to-primary-blue/20 rounded-full blur-3xl opacity-30 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-accent-green/20 to-accent-green-light/20 rounded-full blur-3xl opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>
    </div>
  );
};

export default Chat;
