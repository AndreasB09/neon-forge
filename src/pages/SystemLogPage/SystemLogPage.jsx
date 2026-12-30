import NeonText from '../../components/NeonText/NeonText';
import styles from './SystemLogPage.module.css';

const ContactPage = () => {
    return (
      <div className={styles.ContactPage}>
        <h1>Contact Page</h1>
        <section className={styles.SecOne}>
            <NeonText text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Et eius corporis inventore. Sint iure, excepturi laboriosam deleniti fuga laudantium molestias velit et veniam praesentium tempore fugiat hic ut sapiente deserunt. Cumque sit voluptatum iusto harum non aperiam consectetur soluta inventore recusandae. In illum consectetur nulla magni quaerat quidem illo voluptate."/>
        </section>
      </div>
    );
};

export default ContactPage;