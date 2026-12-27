import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask } from "src/api/tasks";
import { Page } from "src/components";
import styles from "src/pages/TaskDetail.module.css";

import type { Task } from "src/api/tasks";

export function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    async function loadTask(taskId: string) {
      const result = await getTask(taskId);
      if (result.success) {
        setTask(result.data);
      } else {
        setTask(null);
      }
    }

    void loadTask(id);
  }, [id]);

  if (!task) {
    return (
      <Page>
        <Link to="/">Back to home</Link>
        <div className={styles.container}>
          <span className={styles.title}>This task doesn't exist!</span>
        </div>
      </Page>
    );
  }

  return (
    <Page>
      <title>{`${task.title} | TSE Todos`}</title>
      <p>
        <Link to="/">Back to home</Link>
      </p>
      <div className={styles.container}>
        <span className={styles.title}> {task.title} </span>
        <button type="button" className={styles.button}>
          Edit task
        </button>
      </div>

      <div>
        <span className={styles.description}>
          {task.description ? task.description : "(No description)"}
        </span>
      </div>

      <div className={styles.innerContainer}>
        {<span className={styles.label}>Assignee</span>}
        <span>
          <span>{task.assignee?.name ?? "Not assigned"}</span>
        </span>
      </div>
      <div className={styles.innerContainer}>
        {<span className={styles.label}>Status</span>}
        <span>{task.isChecked ? "Done" : "Not done"}</span>
      </div>
      <div className={styles.innerContainer}>
        {<span className={styles.label}>Date created</span>}
        <span>
          {new Intl.DateTimeFormat("en-US", {
            dateStyle: "full",
            timeStyle: "short",
          }).format(new Date(task.dateCreated))}
        </span>
      </div>
    </Page>
  );
}
