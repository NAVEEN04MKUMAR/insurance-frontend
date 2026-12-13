import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import CommonInsurance from './insurance/CommonInsurance.jsx';
import BuildingInsurance from './insurance/BuildingInsurance.jsx';
import PackageInsurance from './insurance/PackageInsurance.jsx';

function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <h1>Insurance Quotes</h1>
        <nav className="app-nav">
          <NavLink to="/common">Common</NavLink>
          <NavLink to="/building">Building</NavLink>
          <NavLink to="/package">Package</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/common" replace />} />
          <Route path="/common" element={<CommonInsurance />} />
          <Route path="/building" element={<BuildingInsurance />} />
          <Route path="/package" element={<PackageInsurance />} />
          <Route path="*" element={<Navigate to="/common" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
