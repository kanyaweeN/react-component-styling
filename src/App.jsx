import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";
import iconError from "./assets/frown.svg";
import iconWarning from "./assets/alert-triangle.svg";
import iconInfo from "./assets/alert-circle.svg";
import iconSuccess from "./assets/check-circle.svg";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <div className="button-row">
          <div className="label">Primary</div>
          <Button variant="primary">Large</Button>
        </div>
        <div className="button-row">
          <div className="label">Second</div>
          <Button variant="secondary">Large</Button>
        </div>
        <div className="button-row">
          <div className="label">Error</div>
          <Button variant="danger">Large</Button>
        </div>
        <div className="button-row">
          <div className="label">Success</div>
          <Button variant="success">Large</Button>
        </div>
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert type="error" iconSrc={iconError} message="This is error alert box" />
        <Alert type="warning" iconSrc={iconWarning} message="This is warning alert box" />
        <Alert type="info" iconSrc={iconInfo} message="This is info alert box" />
        <Alert type="success" iconSrc={iconSuccess} message="This is success alert box" />
      </div>
    </div>
  );
}

export default App;
