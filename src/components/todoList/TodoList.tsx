"use client";
import React from "react";
import styles from "./todoList.module.css";
import { useGetTodosQuery } from "@/src/api/todo";
import Image from "next/image";

const TodoList = () => {
  const { data, isLoading, isError } = useGetTodosQuery();
  console.log(data);

  if (isLoading) {
    return <h1 style={{ textAlign: "center" }}>Loading...</h1>;
  }
  if (isError) {
    return <h1>Sorry!</h1>;
  }
  return (
    <div className={styles.container}>
      <div className="container">
        <div className="mainContainer">
          {data?.data.map((item) => (
            <div key={item._id} className={styles.card}>
              {/* <Image
                src={item.image}
                alt={item.name}
                width={250}
                height={250}
              /> */}

              <div className={styles.title}>
                <h2>{item.name}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodoList;
