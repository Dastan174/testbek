"use client";
import React, { useState } from "react";
import styles from "./addTask.module.css";
import { usePostMutation } from "@/src/api/add-todo";

const AddTask = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const { mutate: createProduct, data, isPending, isError } = usePostMutation();
  return (
    <div className={styles.container}>
      <div className="container">
        <div className={styles.mainContainer}>
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="image"
          />
          <input
            onChange={(e) => setImage(e.target.value)}
            type="text"
            placeholder="name"
          />
          <button
            onClick={() =>
              createProduct({
                name,
                image,
              })
            }
          >
            {isPending ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
