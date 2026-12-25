import styles from "./ScssDemo.module.scss";

const tasks = [
  {
    id: 1,
    title: "Learn Next.js",
    description: "Understand the App Router",
    status: "Completed",
  },
  {
    id: 2,
    title: "Learn SCSS Modules",
    description: "Understand component-level styling",
    status: "Pending",
  },
  {
    id: 3,
    title: "Build TaskFlow",
    description: "Create a task management application",
    status: "Pending",
  },
];

export default function ScssDemo() {
  return (
    <div className={styles.container}>
      <h1>My Tasks</h1>

      <p className={styles.description}>Manage your tasks using TaskFlow.</p>

      <div className={styles.taskList}>
        {tasks.map((task) => (
          <div className={styles.taskCard} key={task.id}>
            <div>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>

            <span
              className={`${styles.status} ${
                task.status === "Completed" ? styles.completed : styles.pending
              }`}
            >
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
