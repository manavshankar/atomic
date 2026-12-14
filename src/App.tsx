import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Components from './pages/Components';
import ComponentDetail from './pages/ComponentDetail';
import Categories from './pages/Categories';
import CreateComponent from './pages/CreateComponent';
import About from './pages/About';
import Profile from './pages/Profile';
import PrivateRoute from './pages/PrivateRoute';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/components" element={<Components />} />
            <Route path="/components/:id" element={<ComponentDetail />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/about" element={<About />} />
            <Route path="/" element={<PrivateRoute />}>
              <Route path="/profile" element={<Profile/>} />
            </Route>
            <Route path="/" element={<PrivateRoute />}>
              <Route path="/create" element={<CreateComponent />} />
            </Route>
          </Routes>
        </main>
        <hr />
        <Footer />
      </div>
    </Router>
  );
}

export default App;