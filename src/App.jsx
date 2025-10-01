import ControlledForm from "./components/ControlledForm";
import UncontrolledForm from "./components/UncontrolledForm";
import Users from "./components/Users";
import "./styles.css"; 

function App() {
  return (
    <div>
      <ControlledForm />
      <UncontrolledForm />
      <Users />
    </div>
  );
}

export default App;
