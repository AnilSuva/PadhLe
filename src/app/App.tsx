import { RouterProvider } from 'react-router-dom';
import { PreferencesProvider } from '../hooks/usePreferences';
import { appRouter } from './router';

export function App() {
  return (
    <PreferencesProvider>
      <RouterProvider router={appRouter} />
    </PreferencesProvider>
  );
}

export default App;
