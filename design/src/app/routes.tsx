import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Home } from "./pages/Home";
import { MyPets } from "./pages/MyPets";
import { PetDetail } from "./pages/PetDetail";
import { Care } from "./pages/Care";
import { Market } from "./pages/Market";
import { Profile } from "./pages/Profile";
import { Auth } from "./pages/Auth";
import { Onboarding } from "./pages/Onboarding";
import { AIChat } from "./pages/AIChat";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const isOnboarded = localStorage.getItem("isOnboarded") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/auth" replace />;
  }

  if (!isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
};

export const router = createBrowserRouter([
  {
    path: "/auth",
    Component: Auth,
  },
  {
    path: "/onboarding",
    element: (
      <Onboarding />
    ),
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: Home },
      { path: "pets", Component: MyPets },
      { path: "pets/:id", Component: PetDetail },
      { path: "care", Component: Care },
      { path: "market", Component: Market },
      { path: "profile", Component: Profile },
    ],
  },
  {
    path: "/ai-chat",
    element: (
      <ProtectedRoute>
        <AIChat />
      </ProtectedRoute>
    ),
  },
]);
