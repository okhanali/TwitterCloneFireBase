import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/login/İndex";
import Feed from "./pages/feed/İndex";
import Protected from "./component/protected";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<Protected />}>
          <Route path="/feed" element={<Feed />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
