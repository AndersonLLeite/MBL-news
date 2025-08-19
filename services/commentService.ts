import { db } from '../firebaseConfig';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  serverTimestamp,
  Timestamp,
  deleteDoc,
  doc
} from 'firebase/firestore';
import { Comment } from '../types';

type NewCommentData = Omit<Comment, 'id' | 'timestamp'>;

const commentsCollectionRef = collection(db, 'comments');

export const commentService = {
  getCommentsForArticle: async (articleId: string): Promise<Comment[]> => {
    const q = query(
      commentsCollectionRef, 
      where('articleId', '==', articleId),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Comment));
  },

  addComment: async (commentData: NewCommentData): Promise<Comment> => {
    const docRef = await addDoc(commentsCollectionRef, {
      ...commentData,
      timestamp: serverTimestamp(),
    });
    return {
      ...commentData,
      id: docRef.id,
      timestamp: Timestamp.now(),
    };
  },

  deleteComment: async (id: string): Promise<boolean> => {
    try {
      const commentDocRef = doc(db, 'comments', id);
      await deleteDoc(commentDocRef);
      return true;
    } catch (error) {
      console.error("Erro ao apagar comentário:", error);
      return false;
    }
  }
};
