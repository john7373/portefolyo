import "./App.css";

// import Biography from "./assets/components/Bio/bio";
// import Profile from "./assets/components/profile-card/profile-carde";
// import StageContent from "./assets/components/experience/stage/stageContent";
// import ProContent from "./assets/components/experience/pro/proContent";

import Navbar from "../src/assets/components/Navbar/Navbar";

function App() {
  return (
    <>

      <div style={{ display: "flex" , justifyContent: "center", marginTop: "20px", gap: "40px" }}>
        {/* <Profile />
        <Biography />
      </div>
      <div>
        <StageContent />
      </div>
      <div>
        <ProContent /> */}

        <hear>
          <Navbar />
        </hear>
      </div>
    </>
  );
}

export default App;
