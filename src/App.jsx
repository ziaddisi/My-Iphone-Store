import AppRoutes from "./routes/AppRoutes";
import useAppDirection from "./hooks/useAppDirection";

function App() {
  useAppDirection();
  return <AppRoutes />;
}

export default App;
