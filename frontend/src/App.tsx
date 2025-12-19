import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { Dashboard } from './pages/Dashboard';
import { Layout } from './components/Layout';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="map" element={<PlaceholderPage title="Global Risk Map" />} />
            <Route path="markets" element={<PlaceholderPage title="Market Impact" />} />
            <Route path="simulator" element={<PlaceholderPage title="Policy Simulator" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="card p-12 text-center">
    <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{title}</h2>
    <p style={{ color: 'var(--text-muted)' }}>Coming soon</p>
  </div>
);

export default App;

