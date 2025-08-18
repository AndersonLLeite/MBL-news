import { db } from '../firebaseConfig';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  orderBy,
  serverTimestamp,
  Timestamp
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
        timestamp: Timestamp.now(), // Approximate for immediate return
    };
  },
};