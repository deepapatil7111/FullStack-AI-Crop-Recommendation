
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Leaf,
  Send,
  Bot,
  User,
  Plus,
  Trash2,
  ArrowLeft,
  Sprout,
  CloudSun,
  Droplets,
  Bug,
  Sparkles,
  LoaderCircle
} from "lucide-react";

function AIAssistant() {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  // CHAT STATES
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);

  // AUTO SCROLL
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  // AI SUGGESTIONS
  const suggestions = [
    {
      icon: <Sprout size={22} />,
      title: "Crop Selection",
      description: "Which crop is suitable for my soil?",
      question: "Which crops are suitable for different soil types?"
    },
    {
      icon: <Droplets size={22} />,
      title: "Irrigation Advice",
      description: "How much water do my crops need?",
      question: "Give me irrigation advice for common crops."
    },
    {
      icon: <Bug size={22} />,
      title: "Pest Management",
      description: "How can I prevent crop pests?",
      question: "How can I prevent common crop pests naturally?"
    },
    {
      icon: <CloudSun size={22} />,
      title: "Weather Advice",
      description: "How does weather affect farming?",
      question: "How should farmers prepare their crops for changing weather?"
    }
  ];

  // SEND MESSAGE TO GEMINI AI
  const sendMessage = async (customQuestion) => {
    const text = (customQuestion || question).trim();

    if (!text || loading) return;

    // CHECK LOGIN TOKEN
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please log in again.");
      navigate("/");
      return;
    }

    // USER MESSAGE
    const userMessage = {
      role: "user",
      text
    };

    const updatedMessages = [
      ...messages,
      userMessage
    ];

    setMessages(updatedMessages);
    setQuestion("");
    setLoading(true);

    try {
      // SEND REQUEST TO BACKEND
      const response = await axios.post(
        "https://fullstack-ai-crop-recommendation-1.onrender.com/api/chat/ask",
        {
          question: text,
          history: messages.slice(-20),
          chatId: chatId
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // SAVE CONVERSATION ID
      if (response.data.chatId) {
        setChatId(response.data.chatId);
      }

      // DISPLAY AI ANSWER
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          text:
            response.data.answer ||
            "I couldn't generate an answer. Please try again."
        }
      ]);

    } catch (error) {
      console.error(
        "AI Assistant error:",
        error.response?.data || error
      );

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          text:
            error.response?.data?.message ||
            "Sorry, I couldn't connect to the AI service. Please try again."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  // START NEW CONVERSATION
  const newChat = () => {
    setMessages([]);
    setQuestion("");
    setChatId(null);
  };

  return (
    <div className="agro-chat-page">

      {/* SIDEBAR */}
      <aside className="agro-chat-sidebar">

        <div className="agro-chat-brand">

          <div className="agro-chat-logo">
            <Leaf size={25} />
          </div>

          <div>
            <h2>AgroSmart</h2>
            <span>Smart Agriculture</span>
          </div>

        </div>

        <button
          className="agro-new-chat"
          onClick={newChat}
        >
          <Plus size={19} />
          New Conversation
        </button>

        <div className="agro-chat-side-label">
          AI TOOLS
        </div>

        <div className="agro-chat-active">
          <Bot size={19} />
          AI Assistant
        </div>

        <div className="agro-chat-sidebar-bottom">

          <div className="agro-chat-help">

            <Sparkles size={20} />

            <div>
              <strong>AgroSmart AI</strong>
              <p>Your smart farming companion.</p>
            </div>

          </div>

          <button
            className="agro-back-dashboard"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

        </div>

      </aside>

      {/* MAIN CHAT AREA */}
      <main className="agro-chat-main">

        {/* HEADER */}
        <header className="agro-chat-header">

          <div className="agro-chat-header-title">

            <div className="agro-mobile-logo">
              <Leaf size={22} />
            </div>

            <div>
              <h2>AI Assistant</h2>

              <span>
                <span className="agro-online-dot"></span>
                Powered by Gemini AI
              </span>
            </div>

          </div>

          <button
            className="agro-clear-chat"
            onClick={newChat}
          >
            <Trash2 size={17} />
            Clear Chat
          </button>

        </header>

        {/* CHAT CONTENT */}
        <section className="agro-chat-content">

          {messages.length === 0 ? (

            /* WELCOME SCREEN */
            <div className="agro-welcome">

              <div className="agro-welcome-icon">
                <Bot size={38} />
                <span>
                  <Sparkles size={15} />
                </span>
              </div>

              <div className="agro-welcome-tag">
                <Sparkles size={14} />
                YOUR SMART FARMING COMPANION
              </div>

              <h1>
                Hello, Farmer!
                <br />
                <span>How can I help you today?</span>
              </h1>

              <p className="agro-welcome-description">
                Ask me anything about agriculture, crop cultivation,
                irrigation, soil health, pests and farming practices.
              </p>

              {/* SUGGESTION CARDS */}
              <div className="agro-suggestion-grid">

                {suggestions.map((item, index) => (

                  <button
                    className="agro-suggestion-card"
                    key={index}
                    onClick={() => sendMessage(item.question)}
                  >

                    <div className="agro-suggestion-icon">
                      {item.icon}
                    </div>

                    <strong>{item.title}</strong>

                    <p>{item.description}</p>

                  </button>

                ))}

              </div>

            </div>

          ) : (

            /* CHAT MESSAGES */
            <div className="agro-message-list">

              {messages.map((message, index) => (

                <div
                  className={`agro-message ${
                    message.role === "user"
                      ? "agro-user-message"
                      : "agro-ai-message"
                  }`}
                  key={index}
                >

                  <div className="agro-message-avatar">

                    {message.role === "user" ? (
                      <User size={19} />
                    ) : (
                      <Bot size={20} />
                    )}

                  </div>

                  <div className="agro-message-body">

                    <strong>
                      {message.role === "user"
                        ? "You"
                        : "AgroSmart AI Assistant"}
                    </strong>

                    <p>{message.text}</p>

                  </div>

                </div>

              ))}

              {/* LOADING INDICATOR */}
              {loading && (

                <div className="agro-message agro-ai-message">

                  <div className="agro-message-avatar">
                    <Bot size={20} />
                  </div>

                  <div className="agro-message-body">

                    <strong>
                      AgroSmart AI Assistant
                    </strong>

                    <p className="agro-typing">

                      <LoaderCircle
                        size={16}
                        className="agro-loader"
                      />

                      Thinking...

                    </p>

                  </div>

                </div>

              )}

              <div ref={messagesEndRef} />

            </div>

          )}

        </section>

        {/* MESSAGE INPUT */}
        <div className="agro-chat-input-area">

          <form
            className="agro-chat-input-box"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >

            <textarea
              placeholder="Ask AgroSmart AI anything about farming..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows={1}
            />

            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="agro-send-button"
            >
              <Send size={19} />
            </button>

          </form>

          <p className="agro-input-note">
            AgroSmart AI can make mistakes. Verify important farming
            decisions with a local agricultural expert.
          </p>

        </div>

      </main>

    </div>
  );
}

export default AIAssistant;
