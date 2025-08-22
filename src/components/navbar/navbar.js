import React, { useEffect, useState } from 'react';
import styles from './navbar.module.css';
import ChangeLanguage from '../changeLanguage/changeLanguage';
import Login from '../../assets/telephone.svg';
import Hamburger from '../../assets/hamburgerMenu.svg';
import HamburgerScrolled from '../../assets/hamburgerScrolled.svg';
import Login1 from '../../assets/telephoneBlue1.svg';
import CustomsLogo from '../../assets/customsLogo.svg';
import CustomsLogoColored from '../../assets/logoColored.svg';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import { X, Home, Info, Briefcase, Package, Phone, Layers } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const { t } = useTranslation();
  const [isOnIdPage, setIsOnIdPage] = useState(false);

  // Dynamic base URL detection
  const getBaseUrl = () => {
    const hostname = window.location.hostname;
    const pathname = window.location.pathname;
    
    // If localhost - development
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:3000';
    }
    
    // If on production and path includes /test
    if (pathname.includes('/test')) {
      return 'https://geoglobalgate.com/test';
    }
    
    // Default production URL
    return 'https://geoglobalgate.com';
  };

  const BASE_URL = getBaseUrl();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    // Prevent body scroll when sidebar is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const currentUrl = window.location.href;
    const hasIdInUrl = currentUrl.includes("/amount/");
    setIsOnIdPage(hasIdInUrl);
  }, []);

  // Navigation items with icons for mobile
  const navItems = [
    { id: 'home', label: t("navHome"), icon: <Home size={20} /> },
    { id: 'about', label: t("navAbout"), icon: <Info size={20} /> },
    { id: 'services', label: t("navServices"), icon: <Briefcase size={20} /> },
    { id: 'offers', label: t("navOffers"), icon: <Layers size={20} /> },
    { id: 'contact', label: t("navContact"), icon: <Phone size={20} /> },
  ];

  const handleLogoClick = () => {
    // Redirect to the home page if the URL contains `id` (for example, "/amount/2")
    if (isOnIdPage) {
      window.location.href = BASE_URL;
    } else {
      // If already on home page, scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavItemClick = (itemId) => {
    // Only handle clicks when on /amount/ pages
    if (isOnIdPage) {
      if (itemId === 'home') {
        window.location.href = BASE_URL;
      } else {
        window.location.href = `${BASE_URL}#${itemId}`;
      }
    }
    // If on home page, let react-scroll handle it (no custom click handler needed)
  };

  return (
    <div>
      {isMobile ? (
        // Mobile Navigation
        <div className={`${styles.mobileNav} ${scrolling ? styles.navbarScrolled : ""}`}>
          <img 
            src={scrolling ? HamburgerScrolled : Hamburger} 
            className={styles.hamburger} 
            onClick={toggleSidebar}
            alt="Menu"
          />
          
          <img 
            src={scrolling ? CustomsLogoColored : CustomsLogo} 
            className={styles.logo}
            alt="Logo"
            onClick={handleLogoClick}
            style={{ cursor: 'pointer' }}
          />
          
          <div className={styles.mobileNavItems}>
            <ChangeLanguage />
            <a className={styles.dial} href='tel:+995500703003' aria-label="Call us">
              <img 
                src={scrolling ? Login1 : Login} 
                className={styles.login}
                alt="Phone"
              />
            </a>
          </div>
        </div>
      ) : (
        // Desktop Navigation
        <nav className={`${styles.navbar} ${scrolling ? styles.navbarScrolled : ""}`}>
          <img 
            src={scrolling ? CustomsLogoColored : CustomsLogo} 
            className={styles.logo}
            alt="Logo"
            onClick={handleLogoClick}
            style={{ cursor: 'pointer' }}
          />
          
          <div className={styles.navbarItems}>
            {navItems.map((item) => (
              isOnIdPage ? (
                // Regular anchor links for /amount/ pages
                <a
                  key={item.id}
                  href={item.id === 'home' ? BASE_URL : `${BASE_URL}#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavItemClick(item.id);
                  }}
                  className={styles.navLink}
                >
                  {item.label}
                </a>
              ) : (
                // React-scroll Links for home page - NO onClick handler!
                <Link 
                  key={item.id}
                  to={item.id} 
                  smooth={true} 
                  duration={800}
                  spy={true}
                  activeClass={styles.active}
                  offset={-70}
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>
          
          <div className={styles.navbarRight}>
            <ChangeLanguage />
            <img 
              src={scrolling ? Login1 : Login} 
              className={styles.login}
              alt="Phone"
            />
            <a href='tel:+995500703003' className={styles.number}>
              +995 500-70-30-03
            </a>
          </div>
        </nav>
      )}

      {/* Mobile Sidebar */}
      {isMobile && (
        <>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "-100%" }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 30,
                  duration: 0.3 
                }}
                className={styles.sidebar}
              >
                <button 
                  onClick={toggleSidebar} 
                  className={styles.closeButton}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>

                <ul>
                  {navItems.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {isOnIdPage ? (
                        // Regular anchor for /amount/ pages
                        <a
                          href={item.id === 'home' ? BASE_URL : `${BASE_URL}#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            toggleSidebar();
                            setTimeout(() => {
                              handleNavItemClick(item.id);
                            }, 300);
                          }}
                        >
                          {item.icon}
                          {item.label}
                        </a>
                      ) : (
                        // React-scroll Link for home page
                        <Link 
                          to={item.id} 
                          smooth={true} 
                          duration={800}
                          offset={-60}
                          onClick={toggleSidebar}
                        >
                          {item.icon}
                          {item.label}
                        </Link>
                      )}
                    </motion.li>
                  ))}
                  
                  {/* Phone number in sidebar */}
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.1 }}
                    style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}
                  >
                    <a href='tel:+995500703003' style={{ justifyContent: 'center' }}>
                      <Phone size={20} />
                      +995 500-70-30-03
                    </a>
                  </motion.li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Overlay */}
          <AnimatePresence>
            {isOpen && (
              <motion.div 
                className={styles.overlay} 
                onClick={toggleSidebar}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

export default Navbar;