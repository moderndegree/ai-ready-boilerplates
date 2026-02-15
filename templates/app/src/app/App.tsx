import { HomePage } from '@/app/pages/home';
import { ErrorBoundary } from '@/components/shared/error-boundary';
import { Route, Routes } from 'react-router';

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </ErrorBoundary>
  );
}

export { App };
