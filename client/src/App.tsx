/* ============================================================
   NEXYTAL TRAINERS — App Router
   Routes: Home, Catalogue, Entreprises, Devenir Formateur,
           Blog, Contact, Expertises, Villes, 404
   ============================================================ */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalogue from "./pages/Catalogue";
import Entreprises from "./pages/Entreprises";
import DevenirFormateur from "./pages/DevenirFormateur";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import ExpertisePage from "./pages/ExpertisePage";
import VillePage from "./pages/VillePage";
import FormateurProfile from "./pages/FormateurProfile";
import BlogArticle from "./pages/BlogArticle";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Layout><Home /></Layout>} />
      <Route path="/catalogue" component={() => <Layout><Catalogue /></Layout>} />
      <Route path="/entreprises" component={() => <Layout><Entreprises /></Layout>} />
      <Route path="/devenir-formateur" component={() => <Layout><DevenirFormateur /></Layout>} />
      <Route path="/blog" component={() => <Layout><Blog /></Layout>} />
      <Route path="/contact" component={() => <Layout><Contact /></Layout>} />
      <Route path="/expertises/:slug" component={() => <Layout><ExpertisePage /></Layout>} />
      <Route path="/expertises" component={() => <Layout><ExpertisePage /></Layout>} />
      <Route path="/villes/:slug" component={() => <Layout><VillePage /></Layout>} />
      <Route path="/formateurs/:id" component={() => <Layout><FormateurProfile /></Layout>} />
      <Route path="/blog/:slug" component={() => <Layout><BlogArticle /></Layout>} />
      <Route path="/404" component={() => <Layout><NotFound /></Layout>} />
      <Route component={() => <Layout><NotFound /></Layout>} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
