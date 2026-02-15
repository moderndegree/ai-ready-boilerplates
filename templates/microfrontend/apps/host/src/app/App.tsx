import { HomePage } from '@/app/pages/home';
import { ErrorBoundary } from '@repo/shared-ui';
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
