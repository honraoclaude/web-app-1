import mongoose, { Schema, Document } from 'mongoose'

export interface ILead extends Document {
  name: string
  email: string
  phone?: string
  businessType: string
  challenge: string
  contactTime?: string
  source: 'chatbot' | 'contact'
  status: 'new' | 'contacted' | 'qualified' | 'closed'
  createdAt: Date
  updatedAt: Date
}

const LeadSchema = new Schema<ILead>(
  {
    name:         { type: String, required: true, trim: true },
    email:        { type: String, required: true, trim: true, lowercase: true },
    phone:        { type: String, trim: true },
    businessType: { type: String, required: true, trim: true },
    challenge:    { type: String, required: true, trim: true },
    contactTime:  { type: String },
    source:       { type: String, enum: ['chatbot', 'contact'], default: 'chatbot' },
    status:       { type: String, enum: ['new', 'contacted', 'qualified', 'closed'], default: 'new' },
  },
  { timestamps: true }
)

export default mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema)
