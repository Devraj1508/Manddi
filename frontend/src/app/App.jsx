import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/Approutes";
import "../Style/Global.css";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;