import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword, signOut, User } from 'firebase/auth';

export const authService = {
  login: async (email: string, password: string): Promise<User | null> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      console.error("Firebase login error:", error);
      return null;
    }
  },
  logout: async (): Promise<void> => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Firebase logout error:", error);
    }
  },
  
  // The isAuthenticated check is now handled globally and in real-time
  // by onAuthStateChanged in AuthContext.
};
