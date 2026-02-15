"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Headphones,
  Trash2,
  Settings,
  BarChart3,
  Home,
  Download,
  Sparkles,
  Clock,
  Music,
  Search,
  ChevronDown,
  X,
  Check,
  User,
} from "lucide-react";
import { FileUpload } from "@/components/FileUpload";
import { Heatmap } from "@/components/Heatmap";
import { ArtistChart } from "@/components/ArtistChart";
import { askAI } from "@/lib/ai";
import { cn, formatDuration, formatDate } from "@/lib/utils";

interface StreamRecord {
  ts: string;
  ms_played: number;
  master_metadata_track_name: string;
  master_metadata_album_artist_name: string;
  master_metadata_album_album_name: string;
  spotify_track_uri: string;
  id: string;
}

interface Toast {
  id: string;
  message: string;
  type: "success" | "error";
}

export default function AudioAura() {
  const [activeTab, setActiveTab] = useState<"home" | "dashboard" | "settings">("home");
  const [items, setItems] = useState<StreamRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "duration" | "artist">("date");
  const [aiInsight, setAiInsight] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [userName, setUserName] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("audioaura_data");
    const savedName = localStorage.getItem("audioaura_user");
    const savedDark = localStorage.getItem("audioaura_dark");
    
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {
        setItems(getDefaultData());
      }
    } else {
      setItems(getDefaultData());
    }
    
    if (savedName) setUserName(savedName);
    if (savedDark) setIsDarkMode(savedDark === "true");
    
    setTimeout(() => setLoading(false), 800);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem("audioaura_data", JSON.stringify(items));
    }
  }, [items, loading]);

  useEffect(() => {
    localStorage.setItem("audioaura_user", userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem("audioaura_dark", String(isDarkMode));
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const getDefaultData = (): StreamRecord[] => [
    {
      id: "1",
      ts: "2024-03-15T14:23:00Z",
      ms_played: 234000,
      master_metadata_track_name: "Blinding Lights",
      master_metadata_album_artist_name: "The Weeknd",
      master_metadata_album_album_name: "After Hours",
      spotify_track_uri: "spotify:track:0VjIjW4GlUfm5Mv8vyyLtU",
    },
    {
      id: "2",
      ts: "2024-03-15T16:45:00Z",
      ms_played: 198000,
      master_metadata_track_name: "Save Your Tears",
      master_metadata_album_artist_name: "The Weeknd",
      master_metadata_album_album_name: "After Hours",
      spotify_track_uri: "spotify:track:5QO79kh1waicV47BqGrc3i",
    },
    {
      id: "3",
      ts: "2024-03-16T09:12:00Z",
      ms_played: 245000,
      master_metadata_track_name: "Levitating",
      master_metadata_album_artist_name: "Dua Lipa",
      master_metadata_album_album_name: "Future Nostalgia",
      spotify_track_uri: "spotify:track:463CkQjx2Zk1yXEOBuJ2Kq",
    },
    {
      id: "4",
      ts: "2024-03-16T22:30:00Z",
      ms_played: 312000,
      master_metadata_track_name: "Good 4 U",
      master_metadata_album_artist_name: "Olivia Rodrigo",
      master_metadata_album_album_name: "SOUR",
      spotify_track_uri: "spotify:track:4xqrdfXkTW4T0RauLmz5om",
    },
    {
      id: "5",
      ts: "2024-03-17T08:15:00Z",
      ms_played: 267000,
      master_metadata_track_name: "Heat Waves",
      master_metadata_album_artist_name: "Glass Animals",
      master_metadata_album_album_name: "Dreamland",
      spotify_track_uri: "spotify:track:02MWAaffLxlfxAUY7c5dvx",
    },
    {
      id: "6",
      ts: "2024-03-17T19:20:00Z",
      ms_played: 184000,
      master_metadata_track_name: "Stay",
      master_metadata_album_artist_name: "The Kid LAROI",
      master_metadata_album_album_name: "F*CK LOVE 3: OVER YOU",
      spotify_track_uri: "spotify:track:5PjdY0CKGZdEuoNab3yDmX",
    },
    {
      id: "7",
      ts: "2024-03-18T11:00:00Z",
      ms_played: 223000,
      master_metadata_track_name: "Montero (Call Me By Your Name)",
      master_metadata_album_artist_name: "Lil Nas X",
      master_metadata_album_album_name: "Montero",
      spotify_track_uri: "spotify:track:1SC5rEo1A3r3L5GXtj7xUV",
    },
    {
      id: "8",
      ts: "2024-03-18T15:45:00Z",
      ms_played: 195000,
      master_metadata_track_name: "Peaches",
      master_metadata_album_artist_name: "Justin Bieber",
      master_metadata_album_album_name: "Justice",
      spotify_track_uri: "spotify:track:4iVioWz8sKk8xJ7T7s5v1Y",
    },
    {
      id: "9",
      ts: "2024-03-19T07:30:00Z",
      ms_played: 278000,
      master_metadata_track_name: "Kiss Me More",
      master_metadata_album_artist_name: "Doja Cat",
      master_metadata_album_album_name: "Planet Her",
      spotify_track_uri: "spotify:track:3DarAbFujvKFiePjNjq8QW",
    },
    {
      id: "10",
      ts: "2024-03-19T21:10:00Z",
      ms_played: 301000,
      master_metadata_track_name: "drivers license",
      master_metadata_album_artist_name: "Olivia Rodrigo",
      master_metadata_album_album_name: "SOUR",
      spotify_track_uri: "spotify:track:7lPN2DJI8Yh7rzz0HKBQ7H",
    },
    {
      id: "11",
      ts: "2024-03-20T13:25:00Z",
      ms_played: 215000,
      master_metadata_track_name: "Bad Habits",
      master_metadata_album_artist_name: "Ed Sheeran",
      master_metadata_album_album_name: "=",
      spotify_track_uri: "spotify:track:3rmo8V6ufz8h0AKfxzE4zZ",
    },
    {
      id: "12",
      ts: "2024-03-20T18:40:00Z",
      ms_played: 242000,
      master_metadata_track_name: "Shivers",
      master_metadata_album_artist_name: "Ed Sheeran",
      master_metadata_album_album_name: "=",
      spotify_track_uri: "spotify:track:6b8Be6ljOzmkOmFslEb25P",
    },
  ];

  const handleFileParsed = (data: any[]) => {
    const processed = data.map((item, idx) => ({
      id: `${Date.now()}-${idx}`,
      ts: item.ts || item.endTime || new Date().toISOString(),
      ms_played: item.ms_played || item.msPlayed || 0,
      master_metadata_track_name: item.master_metadata_track_name || item.trackName || "Unknown Track",
      master_metadata_album_artist_name: item.master_metadata_album_artist_name || item.artistName || "Unknown Artist",
      master_metadata_album_album_name: item.master_metadata_album_album_name || item.albumName || "Unknown Album",
      spotify_track_uri: item.spotify_track_uri || item.trackUri || "",
    }));
    
    setItems(processed);
    setToast({ id: Date.now().toString(), message: `Loaded ${processed.length} streaming records`, type: "success" });
    generateInsights(processed);
  };

  const handleFileError = (error: string) => {
    setToast({ id: Date.now().toString(), message: error, type: "error" });
  };

  const generateInsights = async (data: StreamRecord[]) => {
    if (data.length < 5) return;
    setAiLoading(true);
    try {
      const prompt = `Analyze this Spotify listening data and provide 3-4 sentences of insights about listening patterns, genre diversity, and temporal habits. Data sample: ${JSON.stringify(data.slice(0, 20))}`;
      const systemPrompt = "You are a music data analyst specializing in personality insights from listening habits. Be concise, observant, and slightly poetic.";
      const result = await askAI(prompt, systemPrompt);
      setAiInsight(result);
    } catch (err) {
      setAiInsight("Unable to generate AI insights at this time.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setShowDeleteConfirm(null);
    setToast({ id: Date.now().toString(), message: "Record deleted successfully", type: "success" });
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(items, null, 2);
    navigator.clipboard.writeText(dataStr);
    setToast({ id: Date.now().toString(), message: "Data copied to clipboard", type: "success" });
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    
    if (!userName.trim()) {
      setFormError("Display name is required");
      return;
    }
    
    if (userName.length < 2) {
      setFormError("Name must be at least 2 characters");
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setToast({ id: Date.now().toString(), message: "Settings saved successfully", type: "success" });
    }, 500);
  };

  const filteredItems = useMemo(() => {
    let filtered = items;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = items.filter(
        (i) =>
          i.master_metadata_track_name.toLowerCase().includes(q) ||
          i.master_metadata_album_artist_name.toLowerCase().includes(q)
      );
    }
    
    return [...filtered].sort((a, b) => {
      if (sortBy === "date") return new Date(b.ts).getTime() - new Date(a.ts).getTime();
      if (sortBy === "duration") return b.ms_played - a.ms_played;
      if (sortBy === "artist") return a.master_metadata_album_artist_name.localeCompare(b.master_metadata_album_artist_name);
      return 0;
    });
  }, [items, searchQuery, sortBy]);

  const stats = useMemo(() => {
    const totalMs = items.reduce((sum, i) => sum + i.ms_played, 0);
    const uniqueArtists = new Set(items.map((i) => i.master_metadata_album_artist_name)).size;
    const uniqueTracks = new Set(items.map((i) => i.master_metadata_track_name)).size;
    const avgDuration = items.length > 0 ? totalMs / items.length : 0;
    
    return {
      totalHours: Math.round(totalMs / 3600000 * 10) / 10,
      totalPlays: items.length,
      uniqueArtists,
      uniqueTracks,
      avgDuration: Math.round(avgDuration / 1000),
    };
  }, [items]);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="space-y-4 w-64">
          <div className="h-8 bg-bg-raised rounded skeleton" />
          <div className="h-32 bg-bg-raised rounded skeleton" />
          <div className="h-32 bg-bg-raised rounded skeleton" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-base text-text-primary">
      <nav className="sticky top-0 z-50 h-12 bg-bg-raised border-b border-border-default flex items-center px-4 justify-between">
        <div className="flex items-center gap-2">
          <Headphones className="w-5 h-5 text-accent" />
          <span className="font-serif text-lg font-semibold tracking-tight">AudioAura</span>
        </div>
        
        <div className="flex items-center gap-1">
          {[
            { id: "home", label: "Home", icon: Home },
            { id: "dashboard", label: "Dashboard", icon: BarChart3 },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150",
                activeTab === tab.id
                  ? "text-accent bg-accent/10"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === "home" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="editorial mb-8">
              <h1 className="text-text-primary mb-2">Your Music, Decoded</h1>
              <p className="text-text-secondary text-lg max-w-2xl">
                Upload your Spotify Extended Streaming History to uncover AI-generated insights about your listening personality and temporal patterns.
              </p>
            </div>

            <div className="max-w-2xl">
              <FileUpload onFileParsed={handleFileParsed} onError={handleFileError} />
            </div>

            {(aiInsight || aiLoading) && (
              <div className="bg-bg-raised border border-border-default rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <h3 className="font-medium text-text-primary">AI Analysis</h3>
                </div>
                {aiLoading ? (
                  <div className="space-y-2">
                    <div className="h-4 bg-bg-hover rounded skeleton w-3/4" />
                    <div className="h-4 bg-bg-hover rounded skeleton w-1/2" />
                  </div>
                ) : (
                  <p className="text-text-secondary leading-relaxed">{aiInsight}</p>
                )}
              </div>
            )}

            {items.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-bg-raised border border-border-default rounded-lg p-6">
                  <h3 className="font-medium text-text-primary mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent" />
                    Listening Heatmap
                  </h3>
                  <Heatmap data={items} />
                </div>
                
                <div className="bg-bg-raised border border-border-default rounded-lg p-6">
                  <h3 className="font-medium text-text-primary mb-4 flex items-center gap-2">
                    <Music className="w-4 h-4 text-accent" />
                    Top Artists
                  </h3>
                  <ArtistChart data={items} />
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-text-primary">Recent Streams</h2>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                    <input
                      type="text"
                      placeholder="Search tracks or artists..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 pr-4 h-9 bg-bg-base border border-border-default rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none transition-colors w-full sm:w-64"
                    />
                  </div>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      className="appearance-none px-3 pr-8 h-9 bg-bg-base border border-border-default rounded-md text-sm text-text-primary focus:border-accent focus:outline-none cursor-pointer"
                    >
                      <option value="date">Sort by Date</option>
                      <option value="duration">Sort by Duration</option>
                      <option value="artist">Sort by Artist</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary pointer-events-none" />
                  </div>
                </div>
              </div>

              {filteredItems.length === 0 ? (
                <div className="text-center py-16 bg-bg-raised border border-border-default rounded-lg">
                  <Music className="w-12 h-12 text-text-tertiary mx-auto mb-4" />
                  <p className="text-text-secondary mb-2">No streaming records found</p>
                  <p className="text-text-tertiary text-sm">Upload your Spotify data to get started</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredItems.slice(0, 20).map((item) => (
                    <div
                      key={item.id}
                      className="group flex items-center justify-between p-4 bg-bg-raised border border-border-default rounded-lg hover:border-border-strong transition-all duration-150"
                    >
                      <div className="flex-1 min-w-0 mr-4">
                        <p className="font-medium text-text-primary truncate">
                          {item.master_metadata_track_name}
                        </p>
                        <p className="text-sm text-text-secondary truncate">
                          {item.master_metadata_album_artist_name} • {formatDate(item.ts)}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-text-tertiary font-variant-numeric tabular-nums">
                          {formatDuration(item.ms_played)}
                        </span>
                        <button
                          onClick={() => setShowDeleteConfirm(item.id)}
                          className="opacity-0 group-hover:opacity-100 p-2 text-text-tertiary hover:text-error hover:bg-error/10 rounded-md transition-all duration-150"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Listening Dashboard</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-bg-raised border border-border-default rounded-lg p-6">
                <p className="text-text-tertiary text-sm mb-1">Total Hours</p>
                <p className="text-3xl font-semibold text-text-primary font-variant-numeric tabular-nums">
                  {stats.totalHours}
                </p>
              </div>
              <div className="bg-bg-raised border border-border-default rounded-lg p-6">
                <p className="text-text-tertiary text-sm mb-1">Total Plays</p>
                <p className="text-3xl font-semibold text-text-primary font-variant-numeric tabular-nums">
                  {stats.totalPlays}
                </p>
              </div>
              <div className="bg-bg-raised border border-border-default rounded-lg p-6">
                <p className="text-text-tertiary text-sm mb-1">Unique Artists</p>
                <p className="text-3xl font-semibold text-text-primary font-variant-numeric tabular-nums">
                  {stats.uniqueArtists}
                </p>
              </div>
              <div className="bg-bg-raised border border-border-default rounded-lg p-6">
                <p className="text-text-tertiary text-sm mb-1">Unique Tracks</p>
                <p className="text-3xl font-semibold text-text-primary font-variant-numeric tabular-nums">
                  {stats.uniqueTracks}
                </p>
              </div>
            </div>

            <div className="bg-bg-raised border border-border-default rounded-lg p-6">
              <h3 className="font-medium text-text-primary mb-4">Listening Activity</h3>
              <div className="h-64">
                <Heatmap data={items} />
              </div>
            </div>

            <div className="bg-bg-raised border border-border-default rounded-lg p-6">
              <h3 className="font-medium text-text-primary mb-4">Artist Longevity</h3>
              <ArtistChart data={items} limit={15} />
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-text-primary">Settings</h2>
            
            <form onSubmit={handleSettingsSubmit} className="bg-bg-raised border border-border-default rounded-lg p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Display Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g., Alex Chen"
                    className={cn(
                      "w-full h-10 pl-9 pr-3 bg-bg-base border rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none transition-colors",
                      formError ? "border-error focus:border-error" : "border-border-default focus:border-accent"
                    )}
                  />
                </div>
                {formError ? (
                  <p className="text-error text-xs mt-2">{formError}</p>
                ) : (
                  <p className="text-text-tertiary text-xs mt-2">This will appear in your exported reports</p>
                )}
              </div>

              <div className="flex items-center justify-between py-4 border-t border-border-default">
                <div>
                  <p className="font-medium text-text-primary">Dark Mode</p>
                  <p className="text-sm text-text-secondary">Toggle between dark and light themes</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={cn(
                    "w-11 h-6 rounded-full transition-colors duration-150 relative",
                    isDarkMode ? "bg-accent" : "bg-bg-hover"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-150",
                      isDarkMode ? "translate-x-5" : "translate-x-0"
                    )}
                  />
                </button>
              </div>

              <div className="pt-4 border-t border-border-default flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent-hover transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={handleExport}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-bg-base border border-border-default rounded-md text-text-primary hover:bg-bg-hover transition-colors duration-150"
                >
                  <Download className="w-4 h-4" />
                  Export Data
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn">
          <div className="bg-bg-overlay border border-border-default rounded-lg p-6 max-w-sm w-full animate-slideIn">
            <h3 className="font-medium text-text-primary mb-2">Delete Record</h3>
            <p className="text-text-secondary text-sm mb-4">
              Are you sure you want to delete this streaming record? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="px-4 py-2 bg-error text-white rounded-md hover:bg-error/90 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 animate-slideIn">
          <div
            className={cn(
              "flex items-center gap-2 px-4 py-3 rounded-lg border shadow-lg",
              toast.type === "success"
                ? "bg-bg-raised border-success text-success"
                : "bg-bg-raised border-error text-error"
            )}
          >
            {toast.type === "success" ? (
              <Check className="w-4 h-4" />
            ) : (
              <X className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}