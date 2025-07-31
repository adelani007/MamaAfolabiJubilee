import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Invitation from "@/pages/invitation";
import Admin from "@/pages/admin";
import Gifts from "@/pages/gifts";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Invitation} />
      <Route path="/admin" component={Admin} />
      <Route path="/gifts" component={Gifts} />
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
