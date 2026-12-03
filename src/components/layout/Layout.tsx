import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';
import { ScholarshipDetailsModal } from '../scholarships/ScholarshipDetailsModal';
import { DemoDataModal } from '../scholarships/DemoDataModal';
import { ToastContainer } from '../ui/ToastContainer';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
      <ScholarshipDetailsModal />
      <DemoDataModal />
      <ToastContainer />
    </div>
  );
}

