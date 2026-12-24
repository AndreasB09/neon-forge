import styles from './ContactPage.module.css';

const ContactPage = () => {
    return (
      <div className={styles.ContactPage}>
        <h1>Contact Page</h1>
        <section className={styles.SecOne}>
            <p className={styles.neonP}>
                <span className={styles.blink}>L</span>orem ipsum dolor sit amet consectetur adipisicing elit. Et eius corporis inventore. Sint iure, excepturi laboriosam deleniti fuga laudantium molestias velit et veniam praesentium tempore fugiat hic ut sapiente deserunt. Cumque sit voluptatum iusto harum non aperiam consectetur soluta inventore recusandae. In illum consectetur nulla magni quaerat quidem illo voluptate.
            </p>
        </section>
      </div>
    );
};

export default ContactPage;