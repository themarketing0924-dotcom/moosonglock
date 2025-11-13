import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import Home from "@/pages/Home";
import Quiz from "@/pages/Quiz";
import SampleRequest from "@/pages/SampleRequest";
import Admin from "@/pages/Admin";
import LandingTest from "@/pages/LandingTest";
import OfficeFit from "@/pages/OfficeFit";
import SeniorPower from "@/pages/SeniorPower";
import ActiveBoost from "@/pages/ActiveBoost";
import StressFreedom from "@/pages/StressFreedom";
import HowToUse from "@/pages/HowToUse";
import Testimonials from "@/pages/Testimonials";
import Auth from "@/pages/Auth";
import AffiliateDashboard from "@/pages/AffiliateDashboard";
import PersonalLanding from "@/pages/PersonalLanding";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/sample" component={SampleRequest} />
      <Route path="/admin" component={Admin} />
      <Route path="/landing-test" component={LandingTest} />
      <Route path="/office-fit" component={OfficeFit} />
      <Route path="/senior-power" component={SeniorPower} />
      <Route path="/active-boost" component={ActiveBoost} />
      <Route path="/stress-freedom" component={StressFreedom} />
      <Route path="/how-to-use" component={HowToUse} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/auth" component={Auth} />
      <Route path="/affiliate" component={AffiliateDashboard} />
      <Route path="/ref/:code" component={PersonalLanding} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
