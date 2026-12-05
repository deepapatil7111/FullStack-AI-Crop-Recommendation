
import mongoose from "mongoose";

const activityHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  activityType: {
    type: String,
    enum: [
      "crop_recommendation",
      "crop_search",
      "farming_activity"
    ],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

export default mongoose.model(
  "ActivityHistory",
  activityHistorySchema
);
