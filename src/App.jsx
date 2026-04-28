import { BrowserRouter, Routes, Route } from "react-router-dom";
import DefaultLayout from "./layout/DefaultLayout";
import SingleTravel from "./pages/SingleTravel";
import TravelList from "./pages/TravelList";
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route element={<TravelList />} path="/" />
            <Route element={<SingleTravel />} path="/:id" />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
