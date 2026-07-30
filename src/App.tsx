import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home"
import PrediosTZ from './Pages/PrediosTZ/PrediosTZ'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/predio-5-hectareas-tolcayuca-hidalgo"
        element={<PrediosTZ />}
      />
    </Routes>
  );
}

export default App;