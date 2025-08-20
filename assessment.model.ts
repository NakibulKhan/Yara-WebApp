import mongoose, { Document, Types } from 'mongoose';

export interface IAssessment extends Document {
  userId: Types.ObjectId;
  anxietyPercent: number;
  depressionPercent: number;
  ptsdPercent: number;
  email?: string;
  date: Date;
}



const assessmentSchema = new mongoose.Schema<IAssessment>({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  anxietyPercent: { type: Number, required: true },
  depressionPercent: { type: Number, required: true },
  ptsdPercent: { type: Number, required: true },
  email: { type: String },
  date: { type: Date, default: Date.now },
});

// Ensure populated userId includes email
assessmentSchema.set('toObject', { virtuals: true });
assessmentSchema.set('toJSON', { virtuals: true });

export const Assessment = mongoose.model<IAssessment>('Assessment', assessmentSchema);
