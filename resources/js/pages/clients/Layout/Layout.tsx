import React from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import AIChat from '@/components/clients/AIChat';
type LayoutProps = {
    children: React.ReactNode;
};
function Layout({ children }: LayoutProps) {
    return (
        <div className={`min-h-screen bg-gray-100`}>
            <Navbar />
            <main className="pt-20">
                {children}
                <Footer />
            </main>
            <AIChat />
        </div>
    );
}

export default Layout;
