import React, { Component } from 'react';
import styles from './footer.module.css'
import phone from '../../assets/phoneicon.svg'
import email from '../../assets/Emailicon.svg'
import { useTranslation } from 'react-i18next';

function Footer() {

      const { t } = useTranslation();
    
    return ( 
        <div className={styles.footer}>
            <h1>{t("navContact")}</h1>
            <div className={styles.footerItems}>
                    <span>
                        <img src={phone} />
                        <a href='tel:+995500703003'>+995 500-70-30-03</a>
                    </span>
                    <span>
                        <img src={email} />
                        <a href='mailto:geoglobalgate@gmail.com'>geoglobalgate@gmail.com</a>
                    </span>
                    
            </div>
            <div className={styles.rights}>
                <p>Copyright © 2025 - All Rights Reserved</p>
            </div>
        </div>
     );
}

export default Footer;