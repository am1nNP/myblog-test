import React, { useEffect, useState } from 'react';
import Article from '../../Components/article/Article';
import Navbar from '../../Components/navbar/Navbar';
import styled from './home.module.css';
import Footer from '../../Components/footer/Footer';
import { Link } from 'react-router-dom';
import Loader from '../../Components/loader/Loader';
const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch('http://localhost:4000/articles');
        const data = await response.json();
        setArticles(data);
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 500);
      }
    };

    fetchArticles();
  }, []);

  return (
    <>
      <Navbar />
      <div className={styled.homeWrapper}>
        <div className='container'>
          <h2>مقالات</h2>
          <div className={styled.articles}>
            {loading ? (
              <Loader text='در حال بارگذاری مقالات...' />
            ) : (
              articles.map((article) => (
                <Link to={`/article/${article.id}`} key={article.id}>
                  <Article key={article.id} article={article} />
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
