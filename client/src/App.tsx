import { Route, Routes } from "react-router"
import WelcomPage from "./page/WelcomPage"
import FormPage from "./page/FormPage"
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<WelcomPage />} />
        <Route path="/form" element={<FormPage />} />
      </Routes>
    </>
  )
}

export default App
