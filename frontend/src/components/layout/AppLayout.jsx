import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { motion } from 'framer-motion';

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const sidebarWidth = collapsed ? 72 : 256;

  return (
    <div className="min-h-screen bg-[#f6f5f0] dark:bg-[#171812]">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <Navbar sidebarWidth={sidebarWidth} />

      <motion.main
        animate={{ marginLeft: sidebarWidth }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="pt-16 min-h-screen"
      >
        <div className="px-5 sm:px-7 lg:px-9 py-7 max-w-[1480px] mx-auto animate-fade-in">
          <Outlet />
        </div>
      </motion.main>
    </div>
  );
}
