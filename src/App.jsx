import "./App.css";
import { Button } from "./components/Button";
import { Alert } from "./components/Alert";
import frownIcon from "./assets/frown.svg";
import alertTriangle from "./assets/alert-triangle.svg";
import alertCircle from "./assets/alert-circle.svg";
import checkCircle from "./assets/check-circle.svg";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button name="Primary" color="#074EE8" />
        <br />
        <Button name="Secondary" color="#07A4E8" />
        <br />
        <Button name="Error" color="#DE5753" />
        <br />
        <Button name="Success" color="#26B795" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert name="This is error alert box" color="#F9C8C8" icon={frownIcon} />
        <br />
        <Alert name="This is warning alert box" color="#F9D9C8" icon={alertTriangle} />
        <br />
        <Alert name="This is info alert box" color="#F9EBC8" icon={alertCircle} />
        <br />
        <Alert name="This is success alert box" color="#CEF7CD" icon={checkCircle} />
      </div>
    </div>
  );
}

export default App;
