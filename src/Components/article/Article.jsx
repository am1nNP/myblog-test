import style from './article.module.css';
const Article = ({ article }) => {
  const { title, description, urlToImage } = article;
  return (
    <div className={style.articleWrapper}>
      <img src={urlToImage} alt='عکس' />
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
};

export default Article;
