import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout";
import Dashboard from "@/pages/dashboard";
import Onboarding from "@/pages/onboarding";
import NatureMode from "@/pages/nature-mode";
import ImmersiveMode from "@/pages/immersive-mode";
import NotFound from "@/pages/not-found";

// Placeholder for Profile
function Profile() {
  return <div className="p-8 text-center text-muted-foreground">Profile & Settings Component</div>;
}

function Router() {
  return (
    <Switch>
      {/* Fullscreen routes (no layout) */}
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/immersive" component={ImmersiveMode} />
      
      {/* Routes with Layout */}
      <Route path="/nature">
         <NatureMode /> {/* Nature mode has its own semi-layout, but technically could be inside or outside. Let's keep it full for now. */}
      </Route>

      <Route path="/">
         <Layout>
            <Dashboard />
         </Layout>
      </Route>
      
      <Route path="/profile">
        <Layout>
          <Profile />
        </Layout>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
