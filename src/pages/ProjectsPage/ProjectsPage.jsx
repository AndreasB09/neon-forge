import styles from './ProjectsPage.module.css';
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
            <img src={imageTwo} alt="Second test image" />
          </div>
          <p>Feautured Poject // 001</p>
          <h2>Ghost Protocol</h2>
          <p>
            A neural interface designed to operate beyond the limits of
            conventional hardware. Prototype status: unstable. User feedback:
            classified.
          </p>
          <div className={styles.detailsWrap}>
            <a href="">View details</a>
            <p>NF-001 / 2079</p>
          </div>
        </div>
      </div>
    );
};

export default AboutPage;