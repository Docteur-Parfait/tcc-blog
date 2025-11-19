import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from './config';

export interface Message {
  name: string;
  email: string;
  message: string;
  createdAt: Timestamp;
}

export const messagesCollection = collection(db, 'messages');

export async function createMessage(messageData: Omit<Message, 'createdAt'>): Promise<void> {
  await addDoc(messagesCollection, {
    ...messageData,
    createdAt: Timestamp.now(),
  });
}

