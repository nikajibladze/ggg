import React, { useState, useRef, useEffect } from 'react';
import './changeLanguage.css';
import CurrencyFlag from 'react-currency-flags';
import { useTranslation } from 'react-i18next'; // Import useTranslation

const languages = [
    { code: 'en', name: 'English', flag: 'GBP' },
    { code: 'ge', name: 'Georgian', flag: 'GEL' },
    { code: 'ru', name: 'Russian', flag: 'RUB' }, // Added Russian language
];

const ChangeLanguage = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const dropdownRef = useRef(null);
    const { i18n } = useTranslation(); // Get the i18n instance

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const selectLanguage = (language) => {
        setSelectedLanguage(language);
        i18n.changeLanguage(language.code); // Change the website's language
        setIsOpen(false);
    };

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const [scrolling, setScrolling] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolling(window.scrollY > 20); // Adjust the threshold as needed
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className="language-selector" ref={dropdownRef}>
            <div className={scrolling ? "language-button navbar-scrolled" : "language-button"} onClick={toggleDropdown}>
                <CurrencyFlag
                    style={{ width: '28px', height: '28px' }}
                    className="currency-flag-main"
                    currency={selectedLanguage.flag}
                />
            </div>
            {isOpen && (
                <div className="dropdown">
                    {languages.map((language) => (
                        <div
                            key={language.code}
                            className="dropdown-item"
                            onClick={() => selectLanguage(language)}
                        >
                            <CurrencyFlag className="currency-flag" currency={language.flag} />
                            <p>{language.name}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ChangeLanguage;
