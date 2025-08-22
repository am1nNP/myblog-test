import { useParams } from 'react-router-dom';
import Footer from '../../Components/footer/Footer';
import Navbar from '../../Components/navbar/Navbar';
import style from './articlepage.module.css';
import { useEffect, useState } from 'react';
import Loader from '../../Components/loader/Loader';
const ArticlePage = () => {
  const params = useParams();
  console.log(params);
  const [article, setArticle] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(
          `http://localhost:4000/articles/${params.id}`
        );
        const data = await response.json();
        setArticle(data);
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 500);
      }
    };

    fetchArticles();
  }, [params.id]);
  return (
    <>
      <Navbar />
      <div className={style.articleWrapper}>
        <div className='container'>
          {loading ? (
            <Loader text='در حال بارگذاری مقاله...' />
          ) : (
            <>
              <h1>{article.title}</h1>
              <div className={style.articleInfo}>
                <span>تاریخ: {article.date}</span>
                <span>نویسنده: {article.author}</span>
              </div>
              <img src={article.urlToImage} alt='عکس' />
              <p>{article.content}</p>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ArticlePage;
