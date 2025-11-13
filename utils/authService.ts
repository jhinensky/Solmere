// utils/authService.ts
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  User
} from 'firebase/auth';
import { auth } from './firebaseConfig';

// Debug logs
console.log('Auth service loaded');
console.log('Auth object:', auth);
console.log('Auth app:', auth?.app);

interface AuthResult {
  success: boolean;
  user?: User;
  error?: string;
}

export const signUp = async (email: string, password: string): Promise<AuthResult> => {
  try {
    console.log('=== SIGN UP ATTEMPT ===');
    console.log('Email:', `"${email}"`);
    console.log('Email length:', email.length);
    console.log('Password length:', password.length);
    console.log('Auth object:', auth);
    
    if (!auth) {
      throw new Error('Firebase auth is not initialized');
    }
    
    const trimmedEmail = email.trim();
    
    if (!trimmedEmail) {
      throw new Error('Email is required');
    }
    
    if (!password) {
      throw new Error('Password is required');
    }
    
    console.log('About to call createUserWithEmailAndPassword...');
    const userCredential = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
    console.log('Sign up successful:', userCredential.user.email);
    
    // Send email verification
    try {
      await sendEmailVerification(userCredential.user);
      console.log('Verification email sent');
    } catch (verificationError) {
      console.warn('Failed to send verification email:', verificationError);
      // Don't fail the signup if email verification fails
    }
    
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('=== SIGN UP ERROR ===');
    console.error('Full error:', error);
    console.error('Error message:', (error as Error).message);
    console.error('Error code:', (error as any).code);
    return { success: false, error: (error as Error).message };
  }
};

export const signIn = async (email: string, password: string): Promise<AuthResult> => {
  try {
    console.log('Sign in attempt:');
    console.log('Email:', `"${email}"`);
    console.log('Email length:', email.length);
    console.log('Password length:', password.length);
    
    if (!auth) {
      throw new Error('Firebase auth is not initialized');
    }
    
    // Trim whitespace from email
    const trimmedEmail = email.trim();
    
    if (!trimmedEmail) {
      throw new Error('Email is required');
    }
    
    if (!password) {
      throw new Error('Password is required');
    }
    
    const userCredential = await signInWithEmailAndPassword(auth, trimmedEmail, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('Sign in error:', (error as Error).message);
    return { success: false, error: (error as Error).message };
  }
};

export const logOut = async () => {
  try {
    if (!auth) {
      throw new Error('Firebase auth is not initialized');
    }
    
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
};

export const listenToAuthState = (callback: (user: User | null) => void) => {
  if (!auth) {
    console.error('Firebase auth is not initialized');
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};