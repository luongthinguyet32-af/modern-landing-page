"use client"; 

import { useState, useEffect } from "react"; 
import { Menu, X, Rocket, Sun, Moon } from "lucide-react"; 
import { Link } from "react-scroll"; 
import { motion, AnimatePresence } from "framer-motion"; 
import { useTheme } from "next-themes";

export default function Navbar() { 
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false); 

  useEffect(() => {
    setMounted(true);
  }, []);


  const isDark = resolvedTheme === "dark";

  const navLinks = [ 
    { name: "Trang chủ", to: "hero" }, 
    { name: "Tính năng", to: "features" }, 
    { name: "Khách hàng", to: "testimonials" }, 
  ]; 

  return ( 
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300"> 
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> 
        <div className="flex justify-between items-center h-20"> 

          {/* Logo */} 
          <div className="flex items-center gap-2 cursor-pointer"> 
            <Rocket className="text-indigo-600 dark:text-indigo-400" size={32} /> 
            <span className="font-bold text-2xl text-gray-900 dark:text-white">NextGen</span> 
          </div> 

          {/* Desktop */}
          <div className="hidden md:flex items-center space-x-8"> 
            {navLinks.map((link) => ( 
              <Link 
                key={link.name} 
                to={link.to} 
                smooth 
                duration={500} 
                offset={-80} 
                className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 font-medium cursor-pointer transition-colors"
              > 
                {link.name} 
              </Link> 
            ))} 

            <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30"> 
              Bắt đầu ngay 
            </button> 

            {/* Dark mode */}
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:scale-110 transition"
            >
              {isDark ? (
                <Sun className="text-yellow-400" size={20} />
              ) : (
                <Moon className="text-gray-700" size={20} />
              )}
            </button>

          </div> 

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2"> 
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-900 dark:text-white p-2"
            > 
              {isOpen ? <X size={28} /> : <Menu size={28} />} 
            </button> 

            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

          </div> 

        </div> 
      </div> 

      {/* Mobile Menu */}
      <AnimatePresence> 
        {isOpen && ( 
          <motion.div  
            initial={{ opacity: 0, height: 0 }}  
            animate={{ opacity: 1, height: "auto" }}  
            exit={{ opacity: 0, height: 0 }} 
            className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800"
          > 
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col"> 
              {navLinks.map((link) => ( 
                <Link 
                  key={link.name} 
                  to={link.to} 
                  smooth 
                  duration={500} 
                  offset={-80} 
                  onClick={() => setIsOpen(false)} 
                  className="block px-3 py-2 text-lg font-medium text-gray-900 dark:text-gray-200"
                > 
                  {link.name} 
                </Link> 
              ))} 

              <button className="w-full bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold">
                Bắt đầu ngay
              </button> 

            </div> 
          </motion.div> 
        )} 
      </AnimatePresence> 

    </nav> 
  ); 
}