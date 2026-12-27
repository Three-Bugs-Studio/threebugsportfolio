import {StrictMode, Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { Analytics } from '@vercel/analytics/react';
import { MotionConfig } from 'motion/react';

const Templates = lazy(() => import('./pages/Templates.tsx'));
const isTemplates = window.location.pathname.replace(/\/$/, '') === '/templates';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Professional, quiet motion: no slides or scales anywhere, only short fades. */}
    <MotionConfig reducedMotion="always">
      {isTemplates ? <Suspense fallback={null}><Templates /></Suspense> : <App />}
    </MotionConfig>
    <Analytics />
  </StrictMode>,
);
