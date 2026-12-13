import CategoriesItem from "../CategoriesItem/CategoriesItem"
import styles from "./CategoriesList.module.css"

function CategoriesList({items}) {
    return (
        <ul className={styles.categorylist}>
            {items.map(category => <CategoriesItem key={category.id} category={category} />)}
        </ul>
    )


}

export default CategoriesList
