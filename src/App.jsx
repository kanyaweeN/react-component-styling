import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";
import AlertCircle from "./assets/alert-circle.svg";
import AlertTriangle from "./assets/alert-triangle.svg";
import CheckCircle from "./assets/check-circle.svg";
import Frown from "./assets/frown.svg";


function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <div className="button-components-section-primary">
          <h2>Primary</h2>
          <Button bgColor="#074EE8" />
        </div>
        <div className="button-components-section-secondary">
          <h2>Secondary</h2>
          <Button bgColor="#07A4E8" />
        </div>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <div className="alert-components-section-primary">
           <Alert icon={Frown} message="This is error alert box" bgColor="#F9C8C8" />
           <Alert icon={AlertTriangle} message="This is warning alert box" bgColor="#F9D9C8" />
           <Alert icon={AlertCircle} message="This is info alert box" bgColor="#F9EBC8" />
           <Alert icon={CheckCircle} message="This is success alert box" bgColor="#CEF7CD" />
        </div>
      </div>
    </div>
  );
}

export default App;
