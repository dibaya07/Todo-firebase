import Logout from "./auth/Logout";
import ProtectedRoute from "./ProtectedRoute";
import Todo from "./Todo";
import UserStatus from "./UserStatus";

function App() {
  return (
    <>
      <ProtectedRoute>
        <h1>My Todo app</h1>
        <UserStatus/>
        <Todo/>
        <Logout/>
      </ProtectedRoute>
    </>
  );
}

export default App;
