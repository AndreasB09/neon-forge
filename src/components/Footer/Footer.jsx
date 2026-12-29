import styles from './Footer.module.css';
import FooterImg from '..//..//assets/images/footer.jpg';

const Footer = () => {
    return (
        <footer>
            <img src={FooterImg} alt="" className={styles.footImg} />
        </footer>
    )
}

export default Footer;