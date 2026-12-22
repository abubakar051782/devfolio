import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { GuestRoute, ProtectedRoute } from './components/RouteGuards';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Landing from './pages/Landing';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Preview from './pages/Preview';
import Register from './pages/Register';
import Templates from './pages/Templates';

export default function App() {
  const { pathname, hash } = useLocation();

  // Scroll to a section for links such as /#features, or to the top on a new page.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* Only for visitors who are not logged in */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Only for logged-in users */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/portfolio/:id/edit" element={<Editor />} />
        <Route path="/portfolio/:id/preview" element={<Preview />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
