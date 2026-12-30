import styles from './Navbar.module.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">Projects</Link></li>
                <li><Link to="/contact">System Log</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;