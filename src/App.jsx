import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ThemeSwitcher from "./components/ThemeSwitcher/ThemeSwitcher";

function App() {

  return (
    <>
      <Navbar />
      {/* <ThemeSwitcher /> */}
      <AppRoutes />
      <Footer />
    </>
  )
}

export default App
