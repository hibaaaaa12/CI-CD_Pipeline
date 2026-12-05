import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import UserInfoForm from "./components/UserInfoForm";
import LetterToSelf from "./components/LetterToSelf";
import LetterToVerivery from "./components/LetterToVerivery";
import TimerPage from "./components/TimerPage";
import ErrorPage from "./components/ErrorPage";
import AboutPage from "./components/AboutPage";
/*import AdminDashboard from "./components/AdminDashboard";*/
import ViewLetters from "./components/ViewLetters";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/start" element={<UserInfoForm />} />
        <Route path="/letter-to-self" element={<LetterToSelf />} />
        <Route path="/letter-to-self" element={<LetterToSelf />} />
        <Route path="/letter-to-verivery" element={<LetterToVerivery />} />
        <Route path="/timer/:userId" element={<TimerPage />} />
        <Route path="/view-letters/:userId" element={<ViewLetters />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Router>
  );
}

export default App;
