
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./History.css";

import {
  Leaf,
  ArrowLeft,
  MessageCircle,
  Sprout,
  Search,
  Trash2,
  Clock,
  Bot,
  User,
  ChevronDown,
  RefreshCw,
  History as HistoryIcon,
  Sparkles,
  X,
  LoaderCircle
} from "lucide-react";

import "./History.css";

const API = "https://fullstack-ai-crop-recommendation-1.onrender.com/api";

function History() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [chats, setChats] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChat, setSelectedChat] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // LOAD BOTH HISTORY TYPES
  const loadHistory = async () => {
    if (!token) {
      navigate("/");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const [chatResponse, activityResponse] = await Promise.all([
        axios.get(`${API}/chat/history`, { headers }),
        axios.get(`${API}/history`, { headers })
      ]);

      setChats(chatResponse.data.chats || []);
      setActivities(activityResponse.data.activities || []);

    } catch (err) {
      console.error("History loading error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load history. Please check your backend."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // OPEN CHAT
  const openChat = async (id) => {
    try {
      const response = await axios.get(
        `${API}/chat/history/${id}`,
        { headers }
      );

      setSelectedChat(response.data.chat);

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to open conversation."
      );
    }
  };

  // DELETE CHAT
  const deleteChat = async (id) => {
    if (!window.confirm("Delete this AI conversation?")) return;

    try {
      await axios.delete(`${API}/chat/history/${id}`, { headers });

      setChats((prev) => prev.filter((chat) => chat._id !== id));

      if (selectedChat?._id === id) {
        setSelectedChat(null);
      }

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to delete conversation."
      );
    }
  };

  // DELETE ACTIVITY
  const deleteActivity = async (id) => {
    if (!window.confirm("Delete this farming activity?")) return;

    try {
      await axios.delete(`${API}/history/activity/${id}`, { headers });

      setActivities((prev) =>
        prev.filter((activity) => activity._id !== id)
      );

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to delete activity."
      );
    }
  };

  // CLEAR ALL HISTORY
  const clearHistory = async () => {
    if (!window.confirm("Delete all your history? This cannot be undone.")) {
      return;
    }

    try {
      if (activeTab === "ai") {
        await axios.delete(`${API}/chat/history`, { headers });
        setChats([]);
        setSelectedChat(null);

      } else if (activeTab === "farming") {
        await axios.delete(`${API}/history`, { headers });
        setActivities([]);

      } else {
        await Promise.all([
          axios.delete(`${API}/chat/history`, { headers }),
          axios.delete(`${API}/history`, { headers })
        ]);

        setChats([]);
        setActivities([]);
        setSelectedChat(null);
      }

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to clear history."
      );
    }
  };

  const filteredChats = chats.filter((chat) =>
    (chat.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const filteredActivities = activities.filter((activity) =>
    `${activity.title} ${activity.activityType}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="history-page">

      {/* HEADER */}
      <header className="history-header">

        <div className="history-brand">
          <div className="history-brand-icon">
            <Leaf size={25} />
          </div>

          <div>
            <h2>AgroSmart</h2>
            <span>SMART AGRICULTURE PLATFORM</span>
          </div>
        </div>

        <button
          className="history-back"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Dashboard
        </button>

      </header>

      <main className="history-main">

        {/* TITLE */}
        <section className="history-intro">

          <div className="history-intro-icon">
            <HistoryIcon size={30} />
          </div>

          <div>
            <div className="history-eyebrow">
              <Sparkles size={14} />
              YOUR PERSONAL ACTIVITY
            </div>

            <h1>History & Activity</h1>

            <p>
              Welcome {user.name?.split(" ")[0] || "Farmer"}!
              Review your previous AI conversations and farming activities.
            </p>
          </div>

        </section>

        {/* STAT CARDS */}
        <section className="history-stats">

          <div className="history-stat-card">
            <div className="history-stat-icon green">
              <HistoryIcon size={22} />
            </div>

            <div>
              <span>Total Records</span>
              <h2>{chats.length + activities.length}</h2>
            </div>
          </div>

          <div className="history-stat-card">
            <div className="history-stat-icon purple">
              <MessageCircle size={22} />
            </div>

            <div>
              <span>AI Conversations</span>
              <h2>{chats.length}</h2>
            </div>
          </div>

          <div className="history-stat-card">
            <div className="history-stat-icon orange">
              <Sprout size={22} />
            </div>

            <div>
              <span>Farming Activities</span>
              <h2>{activities.length}</h2>
            </div>
          </div>

        </section>

        {/* HISTORY PANEL */}
        <section className="history-panel">

          <div className="history-panel-heading">

            <div>
              <h2>Recent History</h2>
              <p>Your saved AgroSmart records</p>
            </div>

            <button
              className="history-refresh"
              onClick={loadHistory}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>

          </div>

          {/* SEARCH */}
          <div className="history-toolbar">

            <div className="history-search">
              <Search size={18} />

              <input
                placeholder="Search your history..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={16} />
                </button>
              )}
            </div>

            <button
              className="history-clear"
              onClick={clearHistory}
              disabled={
                chats.length === 0 &&
                activities.length === 0
              }
            >
              <Trash2 size={16} />
              Clear history
            </button>

          </div>

          {/* TABS */}
          <div className="history-tabs">

            <button
              className={activeTab === "all" ? "active" : ""}
              onClick={() => setActiveTab("all")}
            >
              All History
            </button>

            <button
              className={activeTab === "ai" ? "active" : ""}
              onClick={() => setActiveTab("ai")}
            >
              <MessageCircle size={16} />
              AI Assistant
            </button>

            <button
              className={activeTab === "farming" ? "active" : ""}
              onClick={() => setActiveTab("farming")}
            >
              <Sprout size={16} />
              Farming Activities
            </button>

          </div>

          {/* LOADING */}
          {loading && (
            <div className="history-message">
              <LoaderCircle className="history-loader" size={30} />
              <p>Loading your history...</p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="history-error">
              {error}
              <button onClick={loadHistory}>Try again</button>
            </div>
          )}

          {/* CONTENT */}
          {!loading && !error && (

            <div className="history-records">

              {/* AI HISTORY */}
              {(activeTab === "all" || activeTab === "ai") && (

                <div className="history-section">

                  <div className="history-section-title">
                    <Bot size={20} />
                    <h3>AI Assistant Conversations</h3>
                    <span>{filteredChats.length}</span>
                  </div>

                  {filteredChats.length === 0 ? (
                    <div className="history-empty">
                      <MessageCircle size={30} />
                      <strong>No AI conversations found</strong>
                      <p>Your previous AI chats will appear here.</p>
                    </div>
                  ) : (

                    filteredChats.map((chat) => (

                      <article
                        className="history-record"
                        key={chat._id}
                      >

                        <div className="history-record-icon purple">
                          <MessageCircle size={21} />
                        </div>

                        <div className="history-record-info">
                          <h4>{chat.title}</h4>

                          <p>
                            {chat.lastMessage?.slice(0, 100)}
                          </p>

                          <span>
                            <Clock size={13} />
                            {formatDate(chat.updatedAt)}
                            · {chat.messageCount} messages
                          </span>
                        </div>

                        <div className="history-record-actions">

                          <button
                            className="history-view"
                            onClick={() => openChat(chat._id)}
                          >
                            View
                          </button>

                          <button
                            className="history-delete"
                            onClick={() => deleteChat(chat._id)}
                            title="Delete conversation"
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>

                      </article>

                    ))

                  )}

                </div>

              )}

              {/* FARMING ACTIVITY HISTORY */}
              {(activeTab === "all" || activeTab === "farming") && (

                <div className="history-section">

                  <div className="history-section-title">
                    <Sprout size={20} />
                    <h3>Farming Activities</h3>
                    <span>{filteredActivities.length}</span>
                  </div>

                  {filteredActivities.length === 0 ? (
                    <div className="history-empty">
                      <Sprout size={30} />
                      <strong>No farming activities found</strong>
                      <p>Your crop recommendations and other activities will appear here.</p>
                    </div>
                  ) : (

                    filteredActivities.map((activity) => (

                      <article
                        className="history-record"
                        key={activity._id}
                      >

                        <div className="history-record-icon green">
                          <Sprout size={21} />
                        </div>

                        <div className="history-record-info">
                          <h4>{activity.title}</h4>

                          <p>
                            {activity.activityType?.replaceAll("_", " ")}
                          </p>

                          <span>
                            <Clock size={13} />
                            {formatDate(activity.createdAt)}
                          </span>
                        </div>

                        <button
                          className="history-delete"
                          onClick={() => deleteActivity(activity._id)}
                          title="Delete activity"
                        >
                          <Trash2 size={17} />
                        </button>

                      </article>

                    ))

                  )}

                </div>

              )}

            </div>

          )}

        </section>

        <footer className="history-footer">
          <Leaf size={15} />
          AgroSmart AI · Your farming journey, all in one place.
        </footer>

      </main>

      {/* CHAT DETAIL MODAL */}
      {selectedChat && (

        <div
          className="history-modal-overlay"
          onClick={() => setSelectedChat(null)}
        >

          <div
            className="history-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="history-modal-header">

              <div>
                <h2>{selectedChat.title}</h2>
                <p>AI Assistant Conversation</p>
              </div>

              <button onClick={() => setSelectedChat(null)}>
                <X size={22} />
              </button>

            </div>

            <div className="history-modal-messages">

              {selectedChat.messages?.map((message, index) => (

                <div
                  className={`history-chat-message ${
                    message.role === "user" ? "user" : "assistant"
                  }`}
                  key={index}
                >

                  <div className="history-chat-avatar">
                    {message.role === "user" ? (
                      <User size={17} />
                    ) : (
                      <Bot size={18} />
                    )}
                  </div>

                  <div>
                    <strong>
                      {message.role === "user" ? "You" : "AgroSmart AI"}
                    </strong>

                    <p>{message.text}</p>
                  </div>

                </div>

              ))}

            </div>

            <button
              className="history-modal-close"
              onClick={() => setSelectedChat(null)}
            >
              Close Conversation
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default History;
