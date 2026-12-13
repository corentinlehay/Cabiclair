import { renderToString } from 'react-dom/server';
import App from './App';
import { ErrorBoundary } from './components/error-boundary';
import { ROUTES, NOT_FOUND_META, getJsonLd } from './routes';

export { ROUTES, NOT_FOUND_META, getJsonLd };

export function render(pathname = '/') {
  return renderToString(
    <ErrorBoundary>
      <App ssrPath={pathname} />
    </ErrorBoundary>,
  );
}
