export interface Lead {
  _id?: string
  name: string
  email: string
  phone?: string
  businessType: string
  challenge: string
  contactTime?: string
  source: 'chatbot' | 'contact'
  status: 'new' | 'contacted' | 'qualified' | 'closed'
  createdAt?: string
}

export interface Message {
  _id?: string
  name: string
  email: string
  company?: string
  phone?: string
  service?: string
  message: string
  status: 'unread' | 'read' | 'replied'
  createdAt?: string
}

export interface AdminUser {
  email: string
  role: 'admin'
}

export interface ChatMessage {
  role: 'bot' | 'user'
  text: string
}

export interface ConversationTurn {
  role: 'user' | 'assistant'
  content: string
}
