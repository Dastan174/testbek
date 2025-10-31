import { FC } from "react";
import styles from "./header.module.css";
import Link from "next/link";

export const Header: FC = () => {
  return (
    <header className={styles.container}>
      <div className="container">
        <div className={styles.mainContainer}>
          <h1>Logo</h1>
          <nav>
            <p>
              <Link href="/">Home</Link>
            </p>
            <Link href="/add-task">
              <p>Add task</p>
            </Link>
            <Link href="/edit-task/:id">
              <p>Edit task</p>
            </Link>
          </nav>
          <button>Register</button>
        </div>
      </div>
    </header>
  );
};
