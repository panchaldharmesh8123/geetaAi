import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AudioProvider } from './context/AudioContext';
import { ChatProvider, useChat } from './context/ChatContext';
import { AuthModal } from './components/auth/AuthModal';
import { Navbar } from './components/ui/Navbar';
import { MandalaWatermark } from './components/ui/MandalaWatermark';
import { ToastContainer } from './components/ui/Toast';
import { ChatSidebar } from './components/chat/ChatSidebar';
import { ChatFeed } from './components/chat/ChatFeed';
import { ChatInput } from './components/chat/ChatInput';
import { AmbientAudioPlayer } from './components/audio/AmbientAudioPlayer';
import { DailyWisdomModal } from './components/tools/DailyWisdomCard';
import { MoodAlleviatorModal } from './components/tools/MoodAlleviatorModal';
import { GitaExplorerModal } from './components/tools/GitaExplorerModal';
import { BookmarksDrawer } from './components/tools/BookmarksDrawer';
import { SettingsModal } from './components/tools/SettingsModal';

const MainAppLayout: React.FC = () => {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { sendMessage, isSendingMessage } = useChat();

  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [dailyWisdomOpen, setDailyWisdomOpen] = useState(false);
  const [moodAlleviatorOpen, setMoodAlleviatorOpen] = useState(false);
  const [gitaExplorerOpen, setGitaExplorerOpen] = useState(false);
  const [bookmarksDrawerOpen, setBookmarksDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleSendPrompt = async (promptText: string) => {
    await sendMessage(promptText);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFBF7] text-vedic-navy space-y-4">
        <div className="w-16 h-16 rounded-full bg-amber-500/15 border-2 border-amber-500 flex items-center justify-center animate-spin">
          <span className="text-2xl">🪷</span>
        </div>
        <p className="text-sm font-bold font-cinzel text-amber-900 tracking-wider">
          Om Shanti • Entering Geeta AI...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-vedic-navy flex flex-col relative overflow-x-hidden selection:bg-amber-500 selection:text-white font-sans">
      {/* Sacred Mandala Ambient Watermark */}
      <MandalaWatermark />

      {/* Global Toast Container */}
      <ToastContainer />

      {/* Unauthenticated View -> Auth Modal */}
      {!isAuthenticated ? (
        <AuthModal />
      ) : (
        <div className="flex-1 flex overflow-hidden">
          {/* Chat History & Navigation Sidebar */}
          <ChatSidebar
            isOpenMobile={sidebarOpenMobile}
            onCloseMobile={() => setSidebarOpenMobile(false)}
            onOpenDailyWisdom={() => setDailyWisdomOpen(true)}
            onOpenMoodAlleviator={() => setMoodAlleviatorOpen(true)}
            onOpenGitaExplorer={() => setGitaExplorerOpen(true)}
            onOpenBookmarks={() => setBookmarksDrawerOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
          />

          {/* Main Chat Companion Workspace */}
          <div className="flex-1 flex flex-col min-w-0 lg:pl-72 sm:lg:pl-80 h-screen">
            {/* Header Navbar */}
            <Navbar
              onToggleSidebar={() => setSidebarOpenMobile(true)}
              onOpenDailyWisdom={() => setDailyWisdomOpen(true)}
              onOpenMoodAlleviator={() => setMoodAlleviatorOpen(true)}
              onOpenGitaExplorer={() => setGitaExplorerOpen(true)}
              onOpenBookmarks={() => setBookmarksDrawerOpen(true)}
              onOpenSettings={() => setSettingsOpen(true)}
            />

            {/* Chat Messages Feed */}
            <ChatFeed
              onQuickPrompt={handleSendPrompt}
              onOpenMoodAlleviator={() => setMoodAlleviatorOpen(true)}
            />

            {/* Chat Input Bar */}
            <ChatInput
              onSend={handleSendPrompt}
              isLoading={isSendingMessage}
            />
          </div>
        </div>
      )}

      {/* Ambient Flute & Sound Player (Always floating) */}
      <AmbientAudioPlayer />

      {/* Modals and Drawers */}
      <DailyWisdomModal
        isOpen={dailyWisdomOpen}
        onClose={() => setDailyWisdomOpen(false)}
        onAskGita={handleSendPrompt}
      />

      <MoodAlleviatorModal
        isOpen={moodAlleviatorOpen}
        onClose={() => setMoodAlleviatorOpen(false)}
        onSelectMoodPrompt={handleSendPrompt}
      />

      <GitaExplorerModal
        isOpen={gitaExplorerOpen}
        onClose={() => setGitaExplorerOpen(false)}
        onSelectChapterPrompt={handleSendPrompt}
      />

      <BookmarksDrawer
        isOpen={bookmarksDrawerOpen}
        onClose={() => setBookmarksDrawerOpen(false)}
        onSelectShlokaPrompt={handleSendPrompt}
      />

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <AudioProvider>
        <ChatProvider>
          <MainAppLayout />
        </ChatProvider>
      </AudioProvider>
    </AuthProvider>
  );
}

export default App;
