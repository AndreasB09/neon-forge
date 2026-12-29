import { motion } from 'framer-motion';
import styles from './GlitchText.module.css';
import { Fragment } from 'react';

const GlitchText = ({ text }) => {
  return (
    <span className={styles.glitch}>
      {text.split(" ").map((word, wordIndex) => (
        <Fragment key={wordIndex}>
          {wordIndex > 0 && " "}
          <span className={styles.word}>
            {word.split("").map((char, charIndex) => (
              <motion.span
                key={charIndex}
                initial={{ opacity: 1 }}
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  duration: Math.random() * 4 + 1,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: Math.random() * 3,
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
};

export default GlitchText;