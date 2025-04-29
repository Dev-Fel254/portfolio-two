"use client";

import type React from 'react';
import Header from './Header';
import Footer from './Footer';
import SideNav from './SideNav';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <Header />
      <SideNav position="left" />
      <SideNav position="right" />
      <main className="pb-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}
