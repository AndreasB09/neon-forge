import styles from './ProjectCard.module.css';

function ProjectCard({ title, name, description, serial }) {
    return (
        <div className={styles.cardContainer}>
            <p className={styles.title}>{title}</p>
            <h1>{name}</h1>
            <p>{description}</p>
            <div className={styles.detailsWrap}>
                <a href="">View Details</a>
                <p>{serial}</p>
            </div>
        </div>
    )
}

export default ProjectCard;