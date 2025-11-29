import { Toaster } from "sonner";
import "./App.css";
import Home from "./components/home";

function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <Home />
    </>
  );
}

export default App;
