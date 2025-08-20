import mongoose, { Schema, Document } from 'mongoose';

export interface IMedication extends Document {
  userId: string;
  name: string;
  prescribedBy: string;
  dosage: string;
  frequency: string;
  startDate: Date;
  status: string;
}

const MedicationSchema: Schema = new Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  prescribedBy: { type: String, required: true },
  dosage: { type: String, required: true },
  frequency: { type: String, required: true },
  startDate: { type: Date, required: true },
  status: { type: String, required: true },
});

export default mongoose.model<IMedication>('Medication', MedicationSchema);
