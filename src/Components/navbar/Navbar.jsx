import style from './navbar.module.css';
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <div className={style.headerWrapper}>
      <div className='container'>
        <div className={style.header}>
          <h3>سایت شما</h3>
          <ul className={style.menu}>
            <li>
              <Link to='/'>لیست مقالات</Link>
            </li>
            <li>
              <Link to={'/create-article'}>مقاله ی جدید</Link>
            </li>
            <li>
              <Link to='/about'>درباره ما</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
