import { db } from '../firebaseConfig';
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  serverTimestamp,
  increment,
  Timestamp
} from 'firebase/firestore';
import { Article } from '../types';

// Type helper for creating a new article, as Firestore handles the ID and dates.
type NewArticleData = Omit<Article, 'id' | 'publishedDate' | 'views'>;
type UpdateArticleData = Partial<NewArticleData>;


const articlesCollectionRef = collection(db, 'articles');

export const articleService = {
  getArticles: async (): Promise<Article[]> => {
    const q = query(articlesCollectionRef, orderBy('publishedDate', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Article));
  },

  getArticleById: async (id: string): Promise<Article | null> => {
    const articleDocRef = doc(db, 'articles', id);
    const articleSnap = await getDoc(articleDocRef);

    if (articleSnap.exists()) {
      // Atomically increment the view count.
      await updateDoc(articleDocRef, {
          views: increment(1)
      });
      // Return the article data with the (pre-increment) view count.
      // For instant UI update, you could add 1 to views client-side.
      return { id: articleSnap.id, ...articleSnap.data() } as Article;
    }
    return null;
  },

  createArticle: async (data: NewArticleData): Promise<Article> => {
    const docRef = await addDoc(articlesCollectionRef, {
      ...data,
      publishedDate: serverTimestamp(),
      views: 0,
    });
    return { 
        ...data, 
        id: docRef.id, 
        publishedDate: Timestamp.now(), // Approximate for immediate return
        views: 0 
    };
  },

  updateArticle: async (id: string, data: UpdateArticleData): Promise<Article | null> => {
    const articleDocRef = doc(db, 'articles', id);
    await updateDoc(articleDocRef, data);
    const updatedDoc = await getDoc(articleDocRef);
    return updatedDoc.exists() ? { id: updatedDoc.id, ...updatedDoc.data() } as Article : null;
  },

  deleteArticle: async (id: string): Promise<boolean> => {
    try {
        const articleDocRef = doc(db, 'articles', id);
        await deleteDoc(articleDocRef);
        return true;
    } catch (error) {
        console.error("Error deleting article: ", error);
        return false;
    }
  },
};