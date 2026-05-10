import mongoose, { Schema, Document } from 'mongoose'

export interface IMessage extends Document {
  name: string
  email: string
  company?: string
  phone?: string
  service?: string
  message: string
  status: 'unread' | 'read' | 'replied'
  createdAt: Date
  updatedAt: Date
}

const MessageSchema = new Schema<IMessage>(
  {
    name:    { type: String, required: true, trim: true },
    email:   { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, trim: true },
    phone:   { type: String, trim: true },
    service: { type: String },
    message: { type: String, required: true, trim: true },
    status:  { type: String, enum: ['unread', 'read', 'replied'], default: 'unread' },
  },
  { timestamps: true }
)

export default mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema)
