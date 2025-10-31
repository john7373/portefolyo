import "./App.css";
import Biography from "./assets/components/Bio/bio";
import Profile from "./assets/components/profile-card/profile-carde";
import StageContent from "./assets/components/experience/stage/stageContent";
import ProContent from "./assets/components/experience/pro/proContent";

function App() {
  return (
    <>
      <div>
        <Profile />
      </div>
      <div>
        <Biography />
      </div>
        <div>
        <StageContent />
        </div>
        <div>
        <ProContent />
        </div>
    </>
  );
}

export default App;
