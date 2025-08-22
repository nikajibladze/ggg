import React from 'react';
import styles from './footer.module.css';
import phoneIcon from '../../assets/phoneicon.svg';
import emailIcon from '../../assets/Emailicon.svg';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <motion.footer
      className={styles.footer}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {t("navContact")}
      </motion.h2>

      <motion.div
        className={styles.contacts}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <a className={styles.item} href="tel:+995500703003">
          <img src={phoneIcon} alt="Phone" />
          +995 500-70-30-03
        </a>
        <a className={styles.item} href="mailto:geoglobalgate@gmail.com">
          <img src={emailIcon} alt="Email" />
          geoglobalgate@gmail.com
        </a>
      </motion.div>

      <motion.div
        className={styles.rights}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        © 2025 – All Rights Reserved
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
