import style from './input.module.css';
const Input = ({ label, name, handleChange }) => {
  return (
    <div className={style.inputWrapper}>
      <label>{label}</label>
      <input onChange={handleChange} type='text' name={name} required />
    </div>
  );
};

export default Input;
