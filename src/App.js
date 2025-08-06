import { Alert } from "./Alert";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <Alert
        heading="Success"
        type="Information"
        closable
        onClose={() => console.log("zamkniety")}
      >
        Wszystko jest naprawdę Dobrze
      </Alert>
    </div>
  );
}
