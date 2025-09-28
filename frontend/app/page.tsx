"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [count, setCount] = useState<number>(0);

  // ดึงค่าจาก backend
  useEffect(() => {
    fetch("http://192.168.56.101:5000/get")
      .then((res) => res.json())
      .then((data) => setCount(data.value))
      .catch((err) => console.error("Error fetching count:", err));
  }, []);

  // ฟังก์ชันกดปุ่ม
  const increaseCount = async () => {
    try {
      const res = await fetch("http://192.168.56.101:5000/increase", {
        method: "POST",
      });
      const data = await res.json();
      setCount(data.value);
    } catch (err) {
      console.error("Error increasing count:", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold text-red-600 mb-6">Counter {count}</h1>
      <button
        onClick={increaseCount}
        className="px-6 py-3 bg-blue-600 rounded-lg text-lg hover:bg-blue-800 transition"
      >
        Click Me!
      </button>
    </div>
  );
}
