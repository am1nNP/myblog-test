import AboutUs from './Pages/about us/AboutUs.jsx';
import ArticlePage from './Pages/articlePage/ArticlePage.jsx';
import Home from './Pages/home/Home.jsx';
import CreateArticle from './Pages/createarticle/CreateArticle.jsx';
import { Route, Routes } from 'react-router-dom';
import NotFound from './Pages/notFound/NotFound.jsx';
function App() {
  return (
    <>
      <Routes>
        <Route path='*' element={<NotFound />} />
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<AboutUs />} />
        <Route path='/article/:id' element={<ArticlePage />} />
        <Route path='/create-article' element={<CreateArticle />} />
      </Routes>
    </>
  );
}

export default App;
