import styles from './CategoriesItem.module.css'
import {Link} from 'react-router-dom'
import { categoryUrl } from '../../../catalog'

function CategoriesItem({category}) {
    const isLight = window.Telegram.WebApp.colorScheme === 'light';
    const image = category.images?.[isLight ? 'light' : 'dark']
        ?? (category.img && `${category.img}-${isLight ? 'white' : 'black'}.jpg`);

    return (
        <li>
            <Link className={styles.root} style={{backgroundColor: isLight ? '#fff' : '#1c2431'}} to={categoryUrl(category.id)}>
                {image && <img className={styles.icon} src={`${process.env.PUBLIC_URL}/assets/categories/${image}`} alt="" />}
                <div className={styles.textBlock}><span>{category.text}</span></div>
            </Link>
        </li>
    );
}

export default CategoriesItem
