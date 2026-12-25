import styles from "./Card.module.scss";

type CardProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
};

export default function Card({ title, description, children }: CardProps) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <p>{description}</p>

      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}
