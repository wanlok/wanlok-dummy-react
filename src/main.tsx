import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import { Counter } from "./components/Counter";
// import { Counter2 } from "./components/Counter2";
import { Form } from "./components/Form";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <Counter />
    <hr />
    <Counter2 />
    <hr /> */}
    <Form />
  </StrictMode>
);
