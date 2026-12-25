import styles from './AboutPage.module.css';
import testImage from '../../assets/images/image_test.jpg';
import imageTwo from "../../assets/images/image_test_two.jpg";

const AboutPage = () => {
    return (
      <div className={styles.AboutPage}>
        <div className={styles.sectionOne}>
          <h1>About Page</h1>
          <div className={styles.imageBorder}>
            <img src={testImage} alt="Test" />
          </div>

          <div className={styles.borderTwo}>
            <img src={imageTwo} alt='Second test image' />
          </div>
        </div>
      </div>
    );
};

export default AboutPage;