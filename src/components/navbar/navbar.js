import React, { useEffect, useState } from 'react';
import styles from './navbar.module.css';
import ChangeLanguage from '../changeLanguage/changeLanguage';
import Login from '../../assets/telephone.svg'
import Hamburger from '../../assets/hamburgerMenu.svg'
import HamburgerScrolled from '../../assets/hamburgerScrolled.svg'
import Login1 from '../../assets/telephoneBlue1.svg'
import CustomsLogo from '../../assets/customsLogo.svg'
import CustomsLogoColored from '../../assets/logoColored.svg'
import { useTranslation } from 'react-i18next';
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Menu, X, Home, Info, Briefcase, Layers, Box, Phone } from "lucide-react";


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    const { t } = useTranslation();

  const [scrolling, setScrolling] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) { // Adjust 50 to the point where you want the background to appear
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

  return (
    <div>
      {isMobile ? (
        <div className={`${styles.mobileNav} ${scrolling ? styles.navbarScrolled : ""}`}>
          {scrolling ? (
              <img src={HamburgerScrolled} className={styles.hamburger} onClick={toggleSidebar} />
          ): (
            <img src={Hamburger} className={styles.hamburger} onClick={toggleSidebar} />
          )}
          {scrolling ? (
              <img src={CustomsLogoColored} className={styles.logo} />
          ): (
            <img src={CustomsLogo} className={styles.logo} />
          )}
          <div className={styles.mobileNavItems}>
            <ChangeLanguage/>
            {scrolling ? (
              <a className={styles.dial} href='tel:+995500703003'>
            <img src={Login1} className={styles.login}/>
            </a>
            ): (
              <a className={styles.dial} href='tel:+995500703003'>
              <img src={Login} className={styles.login}/>
              </a>
            )}
        </div>
        </div>
      ): (
        <div className={`${styles.navbar} ${scrolling ? styles.navbarScrolled : ""}`}>
          {scrolling ? (
              <img src={CustomsLogoColored} className={styles.logo} />
          ): (
            <img src={CustomsLogo} className={styles.logo} />
          )}
          <div className={styles.navbarItems}>
        <Link to="home" smooth={true} duration={800}>{t("navHome")}</Link>
        <Link to="about" smooth={true} duration={800}>{t("navAbout")}</Link>
        <Link to="services" smooth={true} duration={800}>{t("navServices")}</Link>
        <Link to="offers" smooth={true} duration={800}>{t("navOffers")}</Link>
        <Link to="contact" smooth={true} duration={800}>{t("navContact")}</Link>
      </div>
        <ChangeLanguage/>
        {scrolling ? (
        <img src={Login1} className={styles.login}/>
        ): (
          <img src={Login} className={styles.login}/>
        )}
        <p className={styles.number}>+995 500-70-30-03</p>
        </div>
      )}
      {isMobile ? (
        <>
        <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: isOpen ? "0%" : "-105%" }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", stiffness: 10 }}
                className={styles.sidebar}
            >

                <button onClick={toggleSidebar} className={styles.closeButton}>
                    <X size={30} />
                </button>

                <ul>
                    <li>
                        <Link to="home" smooth={true} duration={800} onClick={toggleSidebar}>
                        {t("navHome")}
                        </Link>
                    </li>
                    <li>
                        <Link to="about" smooth={true} duration={800} onClick={toggleSidebar}>
                        {t("navAbout")}
                        </Link>
                    </li>
                    <li>
                        <Link to="services" smooth={true} duration={800} onClick={toggleSidebar}>
                        {t("navServices")}
                        </Link>
                    </li>
                    <li>
                        <Link to="offers" smooth={true} duration={800} onClick={toggleSidebar}>
                        {t("navOffers")}
                        </Link>
                    </li>
                    <li>
                        <Link to="contact" smooth={true} duration={800} onClick={toggleSidebar}>
                        {t("navContact")}
                        </Link>
                    </li>
                </ul>
            </motion.div>

    {isOpen && <div className={styles.overlay} onClick={toggleSidebar}></div>}
    </>
      ): (<></>)}
    </div>
  );
}

export default Navbar;
