import styles from "./HomePage.module.css";
import Section from "../../components/Section/Section.jsx";

import ImageOne from "../../assets/images/border_one.jpg";
import ImageTwo from "../../assets/images/border_two.jpg";
import ImageThree from "../../assets/images/border_three.jpg";
import ImageTest from '../../assets/images/image_test.jpg';
import ImageTestTwo from '../../assets/images/image_test_two.jpg'
import ImageTestThree from '../../assets/images/image_test_three.jpg'

const HomePage = () => {
  return (
    <div className={styles.HomePage}>
      <Section
        title="Beyond the Ordinary"
        text="Technology, creativity, and a vision of what's next. Neon Forge explores the intersection of digital design and futuristic aesthetics, creating experiences that stand apart from the everyday."
        image={ImageTest}
      />
      <Section
        title="A Different Perspective"
        text="Inspired by the energy of neon-lit streets and the endless possibilities of tomorrow. A place where bold ideas, digital craftsmanship, and visual experimentation come together."
        image={ImageTestTwo}
        imageFirst={true}
        borderClass="borderSoft"
      />
      <Section
        title="Forged for the Future"
        text="Every detail matters. From the smallest visual element to the overall experience, Neon Forge is built around the idea that technology should be expressive, immersive, and anything but ordinary."
        image={ImageTestThree}
        borderClass="borderReverse"
      />
    </div>
  );
};

export default HomePage;
