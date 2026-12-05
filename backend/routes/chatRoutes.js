
import express from "express";
import mongoose from "mongoose";
import { askGemini } from "../services/geminiService.js";
import ChatHistory from "../models/ChatHistory.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// ASK AI AND SAVE CONVERSATION
router.post("/ask", authMiddleware, async (req, res) => {
  try {
    const { question, history = [], chatId } = req.body;

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question."
      });
    }

    if (question.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Question is too long."
      });
    }

    if (
      !Array.isArray(history) ||
      history.length > 20 ||
      history.some(
        (message) =>
          !message ||
          !["user", "assistant"].includes(message.role) ||
          typeof message.text !== "string" ||
          message.text.length > 4000
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation history."
      });
    }

    let conversation = null;

    if (chatId) {
      if (!mongoose.isValidObjectId(chatId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid conversation ID."
        });
      }

      conversation = await ChatHistory.findOne({
        _id: chatId,
        userId: req.user.id
      });

      if (!conversation) {
        return res.status(404).json({
          success: false,
          message: "Conversation not found."
        });
      }
    }

    const answer = await askGemini(question.trim(), history);

    if (!conversation) {
      conversation = new ChatHistory({
        userId: req.user.id,
        title: question.trim().slice(0, 60),
        messages: []
      });
    }

    conversation.messages.push(
      { role: "user", text: question.trim() },
      { role: "assistant", text: answer }
    );

    await conversation.save();

    return res.json({
      success: true,
      answer,
      chatId: conversation._id
    });

  } catch (error) {
    console.error("AI History Error:", error);

    return res.status(500).json({
      success: false,
      message: "AI assistant is temporarily unavailable."
    });
  }
});

// GET ALL AI CHAT HISTORY
router.get("/history", authMiddleware, async (req, res) => {
  try {
    const chats = await ChatHistory.find({
      userId: req.user.id
    })
      .select("title messages createdAt updatedAt")
      .sort({ updatedAt: -1 });

    const formattedChats = chats.map((chat) => ({
      _id: chat._id,
      title: chat.title,
      messageCount: chat.messages.length,
      lastMessage:
        chat.messages.length > 0
          ? chat.messages[chat.messages.length - 1].text
          : "",
      createdAt: chat.createdAt,
      updatedAt: chat.updatedAt
    }));

    return res.json({
      success: true,
      chats: formattedChats
    });

  } catch (error) {
    console.error("Get Chat History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load AI history."
    });
  }
});

// GET ONE CONVERSATION
router.get("/history/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID."
      });
    }

    const chat = await ChatHistory.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found."
      });
    }

    return res.json({
      success: true,
      chat
    });

  } catch (error) {
    console.error("Load Conversation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load conversation."
    });
  }
});

// DELETE ONE CONVERSATION
router.delete("/history/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID."
      });
    }

    const deleted = await ChatHistory.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found."
      });
    }

    return res.json({
      success: true,
      message: "Conversation deleted successfully."
    });

  } catch (error) {
    console.error("Delete Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete conversation."
    });
  }
});

// CLEAR ALL AI CHAT HISTORY
router.delete("/history", authMiddleware, async (req, res) => {
  try {
    await ChatHistory.deleteMany({
      userId: req.user.id
    });

    return res.json({
      success: true,
      message: "All AI conversations deleted successfully."
    });

  } catch (error) {
    console.error("Clear Chat History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to clear AI history."
    });
  }
});

export default router;
