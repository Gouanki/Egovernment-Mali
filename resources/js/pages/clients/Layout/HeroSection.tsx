import React from 'react';
interface heroProps {
    children: React.ReactNode;
}
function HeroSection({ children }: heroProps) {
    return (
        <section className="max-h-md relative flex items-center justify-center py-6 text-white">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df')",
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[#1A3A6C] to-[#1A3A6C]/80"></div>
            </div>
            {children}
        </section>
    );
}

export default HeroSection;
