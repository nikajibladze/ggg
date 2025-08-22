import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Services from '../../assets/services.jpg';

const About = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div className="about-section" id='about'>
      <style jsx>{`
        .about-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #5C3EBD 0%, #8A63E3 50%, #7B4EC3 100%);
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
        }

        .content-wrapper {
          max-width: 1200px;
          width: 100%;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .text-content {
          color: white;
        }

        .title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          margin-bottom: 1.5rem;
          line-height: 1.2;
          background: linear-gradient(to right, #fff, #e0d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          line-height: 1.8;
          opacity: 0.95;
          margin-bottom: 2rem;
          color: rgba(255, 255, 255, 0.9);
        }

        .graphic-container {
          position: relative;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-wrapper {
          position: relative;
          width: 100%;
          max-width: 500px;
          height: 400px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .main-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px;
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(92, 62, 189, 0.1) 0%, rgba(138, 99, 227, 0.1) 100%);
          pointer-events: none;
        }

        .cta-button {
          display: inline-block;
          padding: 1rem 2.5rem;
          background: white;
          color: #5C3EBD;
          font-weight: 600;
          border-radius: 50px;
          text-decoration: none;
          transition: all 0.3s ease;
          margin-top: 1rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 968px) {
          .content-wrapper {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }

          .graphic-container {
            height: 350px;
            order: -1;
          }

          .image-wrapper {
            max-width: 400px;
            height: 300px;
          }
        }

        @media (max-width: 480px) {
          .about-section {
            padding: 2rem 1rem;
          }

          .image-wrapper {
            max-width: 100%;
            height: 250px;
          }
        }
      `}</style>

      <motion.div
        className="content-wrapper"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="text-content" variants={itemVariants}>
          <h1 className="title">{t('aboutTitle')}</h1>
          <p className="subtitle">
            {t('aboutText')}
          </p>
        </motion.div>

        <motion.div className="graphic-container" variants={itemVariants}>
          <motion.div
            className="image-wrapper"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80" alt="Business Analytics"
              className="main-image"
            />
            <div className="image-overlay"></div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;