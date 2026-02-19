import {
  doc,
  setDoc,
  serverTimestamp,
  FieldValue
} from 'firebase/firestore/lite';
import { db } from '../firebase';

interface WaitlistEntry {
  email: string;
  source: string;
  signupDate: FieldValue;
  lastLogin: FieldValue;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const addToWaitlist = async (email: string): Promise<void> => {
  const trimmedEmail = email.trim().toLowerCase();

  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  if (!db) {
    throw new Error('Service unavailable. Please try again later.');
  }

  try {
    // Use email as document ID so duplicates are rejected by
    // Firestore create-only rules (no read query needed)
    const docRef = doc(db, 'waitlist', trimmedEmail);
    const entry: WaitlistEntry = {
      email: trimmedEmail,
      source: 'podcastbots.ai',
      signupDate: serverTimestamp(),
      lastLogin: serverTimestamp()
    };

    await setDoc(docRef, entry);
  } catch (error) {
    if (error instanceof Error && error.message.includes('PERMISSION_DENIED')) {
      throw new Error('This email is already on the waitlist.');
    }
    throw new Error('Failed to join waitlist. Please try again.');
  }
};
