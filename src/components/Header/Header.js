import styles from './Header.module.css'
import {Link} from 'react-router-dom'
import CartButton from '../CartButton/CartButton'

function Header({path, current, cartData}) {
    return (
        <div className={styles.root}>
            <nav aria-label="Хлебные крошки">
                {path.map(({text, to}) => (
                    <Link key={to} className={styles.textPrev} to={to}>{text + ' > '}</Link>
                ))}
                <span className={styles.textCurrent} aria-current="page">{current}</span>
            </nav>
            <CartButton cart_data={cartData}/>
        </div>
    );
}

export default Header
