import { useState } from 'react';
import Navbar from '../../Components/navbar/Navbar';
import style from './createArticle.module.css';
import Input from '../../Components/input/Input';
import TextArea from '../../Components/textarea/TextArea';
const CreateArticle = () => {
  const [article, setArticle] = useState({
    title: '',
    date: '',
    author: '',
    content: '',
    urlToImage: '',
    description: '',
  });
  const handleChangeArticle = (e) => {
    setArticle((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleChangeArticleContent = (e) => {
    setArticle((prevState) => ({
      ...prevState,
      content: e.target.value,
    }));
  };
  const handleCreateNewArticle = () => {
    const postData = async () => {
      try {
        const response = await fetch('http://localhost:4000/articles', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(article),
        });
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            `HTTP error! status: ${response.status}, message: ${errorText}`
          );
        }
        const result = await response.json();
        console.log(result);
        return result;
      } catch (error) {
        console.error('Error during POST request:', error);
        throw error; // Re-throw the error for further handling
      } finally {
        console.log('done');
      }
    };
    postData();
  };
  return (
    <>
      <Navbar />
      <div className={style.createArticlePage}>
        <div className='container'>
          <h1>ایجاد مقاله جدید</h1>
          <Input
            label='عنوان مقاله :'
            name='title'
            handleChange={handleChangeArticle}
          />
          <Input
            label='تاریخ:'
            name='date'
            handleChange={handleChangeArticle}
          />
          <Input
            label='نویسنده:'
            name='author'
            handleChange={handleChangeArticle}
          />
          <Input
            label='آدرس عکس:'
            name='urlToImage'
            handleChange={handleChangeArticle}
          />
          <Input
            label='توضیح کوتاه'
            name='description'
            handleChange={handleChangeArticle}
          />
          <TextArea handleChange={handleChangeArticleContent} />
          <div className={style.buttonWrapper}>
            <button onClick={handleCreateNewArticle}>ارسال مقاله</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateArticle;
