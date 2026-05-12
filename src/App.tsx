import PrivateRoutes from "./route/PrivateRoute/PrivateRoute";
import PublicRoutes from "./route/PublicRoute/PublicRoutes";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  const isAuthenticated = Boolean(
    localStorage.getItem("accessToken") &&
      localStorage.getItem("refreshToken"),
  );

  return (
    <ErrorBoundary>
      <BrowserRouter>
        {isAuthenticated ? <PrivateRoutes /> : <PublicRoutes />}
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
