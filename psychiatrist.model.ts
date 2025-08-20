import mongoose, { Schema, Document } from 'mongoose';

export interface IPsychiatrist extends Document {
  userId: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  status: string;
}

const PsychiatristSchema: Schema = new Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  status: { type: String, required: true },
});

export default mongoose.model<IPsychiatrist>('Psychiatrist', PsychiatristSchema);
