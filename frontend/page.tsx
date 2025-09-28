"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [count, setCount] = useState<number>(0);

  // ดึงค่าเริ่มต้นจาก backend
  useEffect(() => {
    fetch("http://192.168.56.101:5000/get")
      .then((res) => res.json())
      .then((data) => setCount(data.value))
      .catch((err) => console.error(err));
  }, []);

  // ฟังก์ชันกดปุ่ม
  const handleClick = async () => {
    try {
      const res = await fetch("http://192.168.56.101:5000/increase", {
        method: "POST",
      });
      const data = await res.json();
      setCount(data.value); // อัพเดทค่าใหม่
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20%" }}>
      <h1 style={{ color: "red" }}>Counter {count}</h1>
      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          backgroundColor: "blue",
          color: "white",
          borderRadius: "8px",
        }}
      >
        Click Me!
      </button>
    </div>
  );
}
