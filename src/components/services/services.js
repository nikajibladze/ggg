import React, { useState, useEffect, useRef } from 'react';
import styles from './services.module.css';
import Calculator from '../../assets/Calculator.svg';
import Book from '../../assets/Book.svg';
import File from '../../assets/File.svg';
import Write from '../../assets/Write.svg';
import Document from '../../assets/document.svg';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, BookOpen, FileText, PenTool, FileCheck, ArrowRight } from 'lucide-react';

function Services() {
    const { t } = useTranslation();
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    // You can use either SVG imports or Lucide icons
    // Using Lucide icons as fallback if SVG assets are not available
    const data = [
        {
            name: t("service1") || "Customs Clearance",
            img: Calculator,
            icon: <CalcIcon size={32} />,
            color: "#667eea"
        },
        {
            name: t("service2") || "Documentation",
            img: Book,
            icon: <BookOpen size={32} />,
            color: "#764ba2"
        },
        {
            name: t("service3") || "Freight Forwarding",
            img: File,
            icon: <FileText size={32} />,
            color: "#f093fb"
        },
        {
            name: t("service4") || "Consulting",
            img: Write,
            icon: <PenTool size={32} />,
            color: "#4facfe"
        },
        {
            name: t("service5") || "Logistics",
            img: Document,
            icon: <FileCheck size={32} />,
            color: "#43e97b"
        },
    ];

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { 
            opacity: 0, 
            y: 30,
            scale: 0.9
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15
            }
        }
    };

    return (
        <div className={styles.services} id='services' ref={sectionRef}>
            <div className={styles.backgroundPattern}></div>
            
            <motion.div 
                className={styles.header}
                initial={{ opacity: 0, y: -20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
            >
                <div className={styles.titleWrapper}>
                    <div className={styles.tr1}></div>
                    <h1 className={styles.title}>{t("servicesTitle") || "Our Services"}</h1>
                </div>
            </motion.div>

            <motion.div 
                className={styles.container}
                variants={containerVariants}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
            >
                {data.map((item, index) => (
                    <motion.div
                        key={index}
                        className={styles.serviceCard}
                        variants={itemVariants}
                        whileHover={{ 
                            y: -10,
                            transition: { duration: 0.3 }
                        }}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <div 
                            className={styles.iconWrapper}
                            style={{ 
                                background: hoveredIndex === index 
                                    ? `linear-gradient(135deg, ${item.color}15 0%, ${item.color}30 100%)`
                                    : `linear-gradient(135deg, ${item.color}10 0%, ${item.color}20 100%)`
                            }}
                        >
                            <div 
                                className={styles.iconInner}
                                style={{ color: item.color }}
                            >
                                {/* Try to use img first, fallback to icon */}
                                {item.img ? (
                                    <img src={item.img} alt={item.name} className={styles.serviceIcon} />
                                ) : (
                                    item.icon
                                )}
                            </div>
                            <div 
                                className={styles.iconGlow}
                                style={{ background: item.color }}
                            ></div>
                        </div>

                        <h3 className={styles.serviceName}>{item.name}</h3>
                        
                        <p className={styles.serviceDescription}>
                            {item.description}
                        </p>
                        <div 
                            className={styles.cardHoverEffect}
                            style={{ 
                                background: `linear-gradient(135deg, ${item.color}05 0%, ${item.color}10 100%)`,
                                opacity: hoveredIndex === index ? 1 : 0
                            }}
                        ></div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Decorative Elements */}
            <div className={styles.floatingShape1}></div>
            <div className={styles.floatingShape2}></div>
        </div>
    );
}

export default Services;