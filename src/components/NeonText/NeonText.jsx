import { Fragment, useState } from "react";
import styles from "./NeonText.module.css";

const numberofLetters = 3;

function pickLetters(text) {
  const positions = [...text.matchAll(/\p{L}/gu)].map((match) => match.index);
  const picked = [];

  while (picked.length < numberofLetters && positions.length > 0) {
    const random = Math.floor(Math.random() * positions.length);
    picked.push(...positions.splice(random, 1));
  }

  return picked.sort((a, b) => a - b);
}

function createBatch(text, count) {
  return {
    indexes: pickLetters(text),
    delay: Math.random() * 3,
    count,
  };
}

function NeonText({ text }) {
  const [batch, setBatch] = useState(() => createBatch(text, 0));

  const nextBatch = () => {
    setBatch((previous) => createBatch(text, previous.count + 1));
  };

  return (
    <p className={styles.neon}>
      {batch.indexes.map((index, i) => {
        const start = i === 0 ? 0 : batch.indexes[i - 1] + 1;

        return (
          <Fragment key={`${batch.count}-${index}`}>
            {text.slice(start, index)}
            <span
              className={styles.blink}
              style={{ animationDelay: `${batch.delay}s` }}
              onAnimationEnd={i === 0 ? nextBatch : undefined}
            >
              {text[index]}
            </span>
          </Fragment>
        );
      })}
      {text.slice((batch.indexes.at(-1) ?? -1) + 1)}
    </p>
  );
}

export default NeonText;
