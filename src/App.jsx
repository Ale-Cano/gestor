import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TareasProvider } from './contextos/TareasContext';
import Home from './paginas/Home';
import Proyecto from './paginas/Proyecto';

export default function App() {
  return (
    <TareasProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyecto/:id" element={<Proyecto />} />
        </Routes>
      </Router>
    </TareasProvider>
  );
}