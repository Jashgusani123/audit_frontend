import axios from "axios";
import { useState } from "react";
import { toast } from "sonner";
import VersionHistory from "./version_history";

const Home = () => {
  const [newText, setNewText] = useState("");
  const [oldText, setOldText] = useState("");
  const [history, setHistory] = useState([]);

  const handleSave = async () => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/save-version`, {
        oldText: oldText,
        newText: newText,
      });

      setOldText(newText); //update the last newtext with old for further newtext
      toast.success("Saved");
    } catch (error) {
      console.error(error);
      toast.error("Some Error occur");
    }
  };

  const handleHistory = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/versions`);

      setHistory(response.data.versions);
      toast.success(`versions counts is ${response.data.versions.length}`);
    } catch (error) {
      console.error(error);
      toast.error("Some Error occur");
    }
  };


  return (
    <div className="form_container">
      <textarea
        cols={50}
        rows={10}
        value={newText}
        onChange={(e) => setNewText(e.target.value)}
        autoFocus
        placeholder="write Something ..."
        className="textarea_container"
      />
      <div className="button_gp">
        <button className="save_btn" onClick={handleSave}>
          Save Version
        </button>
        <button className="version_btn" onClick={handleHistory}>
          Version History
        </button>
      </div>
      {history.length > 0 && <VersionHistory data={history} />}
    </div>
  );
};

export default Home;
