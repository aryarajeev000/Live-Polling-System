import Welcome from "./pages/Welcome";
import Student from "./pages/Student";
import Teacher from "./pages/Teacher";
import { PollProvider } from "./context/PollContext";

function App() {
  const role = sessionStorage.getItem("role");
  const path = window.location.pathname;

  return (
    <PollProvider>
      {!role && path === "/" && <Welcome />}

      {role === "teacher" && <Teacher />}

      {role === "student" && <Student />}

      {!role && path !== "/" && <Welcome />}
    </PollProvider>
  );
}

export default App;
