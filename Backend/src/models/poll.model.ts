import mongoose, { Schema, Document } from "mongoose";

export interface IOption {
  id: string;
  text: string;
  isCorrect: boolean; 
}

export interface IPoll extends Document {
  question: string;
  options: IOption[];
  duration: number; // seconds
  startTime: Date;
  isActive: boolean;
  createdAt: Date;
}

const OptionSchema = new Schema<IOption>(
  {
    id: { type: String, required: true },
    text: { type: String, required: true },
    isCorrect: { type: Boolean, default: false } 
  },
  { _id: false }
);

const PollSchema = new Schema<IPoll>(
  {
    question: { type: String, required: true },
    options: { type: [OptionSchema], required: true },
    duration: { type: Number, required: true },
    startTime: { type: Date, required: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const Poll = mongoose.model<IPoll>("Poll", PollSchema);

export default Poll;
