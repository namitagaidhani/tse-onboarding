import React, { useState } from "react";
import { Link } from "react-router-dom";
import { updateTask } from "src/api/tasks";
import { CheckButton, UserTag } from "src/components";
import styles from "src/components/TaskItem.module.css";

import type { Task } from "src/api/tasks";

export type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task: initialTask }: TaskItemProps) {
  const [task, setTask] = useState<Task>(initialTask);
  const [isLoading, setLoading] = useState<boolean>(false);
  const [errorModalMessage, setErrorModalMessage] = useState<string | null>(null);

  let classContainer = styles.textContainer;
  if (task.isChecked) {
    classContainer = `${styles.textContainer} ${styles.checked}`;
  }

  const handleToggleCheck = () => {
    setLoading(true);

    const updated = {
      ...task,
      isChecked: !task.isChecked,
      assignee: task.assignee?._id,
    };
    updateTask(updated)
      .then((result) => {
        if (result.success) {
          setTask(result.data);
        } else {
          setErrorModalMessage(result.error);
        }
        setLoading(false);
      })
      .catch(setErrorModalMessage);
  };

  return (
    <div className={styles.item}>
      <CheckButton checked={task.isChecked} onPress={handleToggleCheck} disabled={isLoading} />
      <div className={classContainer}>
        <span className={styles.title}>
          <Link to={`/task/${task._id}`}>{task.title}</Link>
        </span>
        {task.description && <span className={styles.description}>{task.description}</span>}
      </div>
      <div>
        <UserTag
          className={styles.assignee}
          name={task.assignee?.name}
          profilePictureURL={task.assignee?.profilePictureURL}
        />
      </div>
    </div>
  );
}
