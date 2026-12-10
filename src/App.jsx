import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* ඊළඟට අපි /login, /register, /dashboard පිටු ටික මෙතනට දාමු */}
      </Routes>
    </BrowserRouter>
  );
}