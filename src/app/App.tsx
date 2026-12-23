import "./index.css";
import { HashRouter } from "react-router";
import { Screens } from "./Screens/Screens";

export default function App() {
  return (
    <HashRouter>
      <Screens />
    </HashRouter>
  );
}
