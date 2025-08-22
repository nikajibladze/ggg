import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

// ანიმაციისთვის საჭირო @keyframes.
// ვამატებთ პირდაპირ კომპონენტში <style> თეგის სახით, რომ ყველაფერი ერთად იყოს.
const keyframes = `
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

const styles = {
  mainContainer: {
    width: '100%',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 20px',
    position: 'relative',
    overflow: 'hidden', // ეს მნიშვნელოვანია, რომ ანიმაციამ გვერდი არ "გაზარდოს"
    fontFamily: "'Plus Jakarta Sans', sans-serif",

    // --- თქვენ მიერ მოთხოვნილი სტილები ---
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite',
  },
  title: {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    color: '#ffffff', // შევცვალე ფერი უკეთესი კონტრასტისთვის
    fontWeight: '700',
    marginBottom: '50px',
    textAlign: 'center',
    textShadow: '0px 2px 10px rgba(0, 0, 0, 0.2)', // დავამატე პატარა ჩრდილი
  },
  cardsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
    width: '100%',
    maxWidth: '1200px',
    zIndex: 1, // ვუზრუნველყოფთ, რომ ბარათები ფონზე წინ იყოს
  },
  card: {
    background: 'rgba(255, 255, 255, 0.1)', // გავაღიავე ფონი უკეთესი კონტრასტისთვის
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
    padding: '30px',
    width: '280px',
    minHeight: '250px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    textAlign: 'center',
    backdropFilter: 'blur(12px)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
  },
  serviceName: {
    fontSize: '1.4rem',
    fontWeight: '500',
    color: '#f0f0f0',
  },
  price: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#ffffff',
    margin: '10px 0',
  },
  priceSymbol: {
    fontSize: '1.5rem',
    marginLeft: '5px',
    color: '#ddd6f3',
  },
  warning: {
    fontSize: '1rem',
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: '60px',
    maxWidth: '800px',
    textAlign: 'center',
    lineHeight: '1.5',
    zIndex: 1,
  },
};

// --- მთავარი კომპონენტი ---
function CustomsPrice() {
  const { t } = useTranslation();

  const data = [
    { key: "1", name: t("table1"), price: "120" },
    { key: "2", name: t("table2"), price: "50" },
    { key: "3", name: t("table3"), price: "10" },
    { key: "4", name: t("table7"), price: t("negotiable") },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <>
      <style>{keyframes}</style> {/* ანიმაციის დამატება */}
      <div style={styles.mainContainer} id='offers'>
        <motion.h1
          style={styles.title}
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {t("offersTitle")}
        </motion.h1>

        <motion.div
          style={styles.cardsContainer}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {data.map((item) => (
            <motion.div
              key={item.key}
              style={styles.card}
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 12px 40px 0 rgba(0, 0, 0, 0.3)',
                borderColor: 'rgba(255, 255, 255, 0.4)'
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <h3 style={styles.serviceName}>{item.name}</h3>
              <p style={styles.price}>
                {item.price}
                {/^\d+$/.test(item.price) && <span style={styles.priceSymbol}>₾</span>}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          style={styles.warning}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          {t("warning")}
        </motion.p>
      </div>
    </>
  );
}

export default CustomsPrice;