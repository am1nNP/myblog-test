import style from './textarea.module.css';
const TextArea = ({ handleChange }) => {
  return (
    <div className={style.textareaWrapper}>
      <label>متن :</label>
      <textarea name='content' onChange={handleChange}></textarea>
    </div>
  );
};

export default TextArea;
