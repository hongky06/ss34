// App.tsx
import React from "react";
import Class from "./components/Class"; // <-- cần import

export default function App() {
  return (
    <div>
      <h1>App chính</h1>
      <Class />   {/* <-- nếu thiếu dòng này thì Class.tsx sẽ không hiển thị */}
    </div>
  );
}
