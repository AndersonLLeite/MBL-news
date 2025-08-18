import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

import Header from './components/Header';
import Footer from './components/Footer';
import AdminRoute from './components/AdminRoute';

import HomePage from './pages/HomePage';
import ArticlePage from './pages/ArticlePage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <ThemeProvider>
        <AuthProvider>
        <HashRouter>
            <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/article/:id" element={<ArticlePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route 
                    path="/admin" 
                    element={
                    <AdminRoute>
                        <AdminPage />
                    </AdminRoute>
                    } 
                />
                <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
            <Footer />
            </div>
        </HashRouter>
        </AuthProvider>
    </ThemeProvider>
  );
}

export default App;