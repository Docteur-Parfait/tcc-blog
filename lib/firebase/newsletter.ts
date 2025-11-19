import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from './config';

export interface NewsletterSubscription {
  email: string;
  createdAt: Timestamp;
}

export const newsletterCollection = collection(db, 'newsletter');

export async function subscribeToNewsletter(email: string): Promise<void> {
  await addDoc(newsletterCollection, {
    email,
    createdAt: Timestamp.now(),
  });
}

