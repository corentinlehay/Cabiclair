import { Route, Router, Switch } from 'wouter';
import { getRouterBase } from '@/lib/assets';
import { Layout } from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage';
import ExpertisesPage from '@/pages/ExpertisesPage';
import RealisationsPage from '@/pages/RealisationsPage';
import ApprochePage from '@/pages/ApprochePage';
import StudioPage from '@/pages/StudioPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';

interface AppProps {
  ssrPath?: string;
}

function App({ ssrPath }: AppProps) {
  const base = getRouterBase();
  const fullSsrPath =
    ssrPath !== undefined ? `${base}${ssrPath === '/' ? '/' : ssrPath}` : undefined;

  return (
    <Router base={base} ssrPath={fullSsrPath}>
      <Layout>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/expertises" component={ExpertisesPage} />
          <Route path="/realisations" component={RealisationsPage} />
          <Route path="/approche" component={ApprochePage} />
          <Route path="/a-propos" component={StudioPage} />
          <Route path="/contact" component={ContactPage} />
          <Route component={NotFoundPage} />
        </Switch>
      </Layout>
    </Router>
  );
}

export default App;
