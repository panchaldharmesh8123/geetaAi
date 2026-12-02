import React, { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, 
  Search, 
  MessageSquare, 
  Trash2, 
  Edit2, 
  Check, 
  X, 
  Bookmark, 
  Compass, 
  Settings, 
  LogOut, 
  Sparkles,
  BookOpen,
  HeartHandshake
} from 'lucide-react';

interface ChatSidebarProps {
  onOpenGitaExplorer: () => void;
  onOpenMoodAlleviator: () => void;
  onOpenBookmarks: () => void;
  onOpenSettings: () => void;
  onOpenDailyWisdom: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  onOpenGitaExplorer,
  onOpenMoodAlleviator,
  onOpenBookmarks,
  onOpenSettings,
  onOpenDailyWisdom,
  isOpenMobile,
  onCloseMobile
}) => {
  const { 
    sessions, 
    activeSessionId, 
    createNewChat, 
    selectSession, 
    renameSession, 
    deleteSession, 
    bookmarks 
  } = useChat();
  const { user, logout } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const filteredSessions = sessions.filter(s =>
    s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startRenaming = (e: React.MouseEvent, session: { id: string; title: string }) => {
    e.stopPropagation();
    setEditingSessionId(session.id);
    setEditTitle(session.title);
  };

  const saveRenaming = async (e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      await renameSession(sessionId, editTitle);
    }
    setEditingSessionId(null);
  };

  const cancelRenaming = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingSessionId(null);
  };

  const handleDelete = async (e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this divine reflection?')) {
      await deleteSession(sessionId);
    }
  };

  const handleNewChatClick = async () => {
    await createNewChat();
    if (isOpenMobile) onCloseMobile();
  };

  const handleSessionClick = (id: string) => {
    selectSession(id);
    if (isOpenMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-40 w-72 sm:w-80 bg-[#FAF7F0] border-r border-amber-200/80 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header Branding */}
        <div className="p-4 border-b border-amber-200/60 bg-white/70 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center text-white shadow-sm text-lg">
                🪷
              </div>
              <div>
                <h1 className="text-base font-bold font-cinzel text-amber-950 tracking-wide">
                  Geeta AI
                </h1>
                <p className="text-[10px] text-amber-800/80 font-medium">
                  Spiritual Healing & Life Guide
                </p>
              </div>
            </div>
            {isOpenMobile && (
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-amber-100/60 lg:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* New Chat Button */}
          <button
            onClick={handleNewChatClick}
            className="mt-3.5 w-full py-2.5 px-3.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Divine Guidance</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-3 border-b border-amber-100 bg-[#FAF7F0]">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search past conversations..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white/80 border border-amber-200/60 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500/50"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Spiritual Shortcuts Section */}
        <div className="p-3 border-b border-amber-100 grid grid-cols-2 gap-1.5">
          <button
            onClick={() => { onOpenMoodAlleviator(); if (isOpenMobile) onCloseMobile(); }}
            className="flex items-center gap-1.5 p-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 text-[11px] font-medium transition-colors"
          >
            <HeartHandshake className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span className="truncate">Mood Relief</span>
          </button>
          <button
            onClick={() => { onOpenGitaExplorer(); if (isOpenMobile) onCloseMobile(); }}
            className="flex items-center gap-1.5 p-2 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-900 text-[11px] font-medium transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span className="truncate">18 Chapters</span>
          </button>
          <button
            onClick={() => { onOpenDailyWisdom(); if (isOpenMobile) onCloseMobile(); }}
            className="flex items-center gap-1.5 p-2 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-900 text-[11px] font-medium transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-700 shrink-0" />
            <span className="truncate">Daily Shloka</span>
          </button>
          <button
            onClick={() => { onOpenBookmarks(); if (isOpenMobile) onCloseMobile(); }}
            className="flex items-center gap-1.5 p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-900 text-[11px] font-medium transition-colors justify-between"
          >
            <div className="flex items-center gap-1.5 truncate">
              <Bookmark className="w-3.5 h-3.5 text-rose-700 shrink-0" />
              <span className="truncate">Saved</span>
            </div>
            {bookmarks.length > 0 && (
              <span className="bg-rose-200 text-rose-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                {bookmarks.length}
              </span>
            )}
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-2 py-1 text-[10px] uppercase font-semibold tracking-wider text-slate-400 font-cinzel">
            Recent Guidance Sessions
          </div>

          {filteredSessions.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-400 italic">
              {searchTerm ? 'No matching reflections found' : 'No previous conversations yet. Ask your first question!'}
            </div>
          ) : (
            filteredSessions.map(s => {
              const isActive = s.id === activeSessionId;
              const isEditing = s.id === editingSessionId;

              return (
                <div
                  key={s.id}
                  onClick={() => handleSessionClick(s.id)}
                  className={`group relative flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all text-xs ${
                    isActive
                      ? 'bg-amber-200/60 font-semibold text-amber-950 shadow-sm border border-amber-300/80'
                      : 'hover:bg-amber-100/50 text-slate-700 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1 mr-2">
                    <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-700' : 'text-slate-400'}`} />
                    
                    {isEditing ? (
                      <input
                        type="text"
                        autoFocus
                        value={editTitle}
                        onChange={e => setEditTitle(e.target.value)}
                        onClick={e => e.stopPropagation()}
                        className="w-full py-0.5 px-1.5 bg-white border border-amber-400 rounded text-xs focus:outline-none text-slate-900 font-normal"
                      />
                    ) : (
                      <span className="truncate">{s.title}</span>
                    )}
                  </div>

                  {/* Actions for Session */}
                  {isEditing ? (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={e => saveRenaming(e, s.id)}
                        className="p-1 text-emerald-600 hover:bg-emerald-100 rounded"
                        title="Save title"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={cancelRenaming}
                        className="p-1 text-slate-500 hover:bg-slate-200 rounded"
                        title="Cancel"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="hidden group-hover:flex items-center gap-0.5 shrink-0">
                      <button
                        onClick={e => startRenaming(e, s)}
                        className="p-1 text-slate-400 hover:text-amber-800 hover:bg-amber-100/80 rounded transition-colors"
                        title="Rename"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={e => handleDelete(e, s.id)}
                        className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* User Footer Profile */}
        <div className="p-3 border-t border-amber-200/80 bg-white/70 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-400 flex items-center justify-center text-white text-xs font-bold shrink-0">
                {user?.name?.[0]?.toUpperCase() || 'D'}
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-slate-800 truncate">{user?.name || 'Seeker'}</p>
                <p className="text-[10px] text-slate-500 truncate">
                  {user?.isGuest ? 'Guest Mode' : user?.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={onOpenSettings}
                className="p-1.5 text-slate-500 hover:text-amber-800 hover:bg-amber-100/60 rounded-lg transition-colors"
                title="Settings & API Key"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={logout}
                className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
