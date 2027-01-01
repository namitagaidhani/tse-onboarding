import styles from "src/components/UserTag.module.css";

export type UserTagProps = {
  name?: string;
  profilePictureURL?: string;
};

export function UserTag({ name, profilePictureURL }: UserTagProps) {
  const displayName = name ?? "Not assigned";
  const hasUser = !!name;
  const profilePicURL = profilePictureURL || "/userDefault.svg";
  return (
    <span className={styles.assigneeContainer}>
      {hasUser && <img className={styles.icon} src={profilePicURL} alt={displayName} />}
      <span className={styles.name}>{displayName}</span>
    </span>
  );
}
