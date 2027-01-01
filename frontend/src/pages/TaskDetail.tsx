import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask } from "src/api/tasks";
import { Page, TaskForm, UserTag } from "src/components";
import styles from "src/pages/TaskDetail.module.css";

import type { Task } from "src/api/tasks";

export function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState<Task | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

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

      {isEditing ? (
        <TaskForm
          mode="edit"
          task={task}
          onSubmit={(updatedTask) => {
            setTask(updatedTask);
            setIsEditing(false);
          }}
        />
      ) : (
        <>
          <div className={styles.container}>
            <span className={styles.title}>{task.title}</span>
            {/* <Button
              kind="secondary"
              data-testid="task-edit-button"
              label="Edit task"
              onClick={setIsEditing(true)}
            /> */}
            <button type="button" className={styles.button} onClick={() => setIsEditing(true)}>
              Edit task
            </button>
          </div>

          <div>
            <span className={styles.description}>
              {task.description ? task.description : "(No description)"}
            </span>
          </div>

          <div className={styles.innerContainer}>
            <span className={styles.label}>Assignee</span>
            <UserTag
              name={task.assignee?.name}
              profilePictureURL={task.assignee?.profilePictureURL}
            />
          </div>
          <div className={styles.innerContainer}>
            <span className={styles.label}>Status</span>
            <span>{task.isChecked ? "Done" : "Not done"}</span>
          </div>
          <div className={styles.innerContainer}>
            <span className={styles.label}>Date created</span>
            <span>
              {new Intl.DateTimeFormat("en-US", {
                dateStyle: "full",
                timeStyle: "short",
              }).format(new Date(task.dateCreated))}
            </span>
          </div>
        </>
      )}
    </Page>
  );
}
