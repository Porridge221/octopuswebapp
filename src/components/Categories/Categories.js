import CategoriesList from './CategoriesList/CategoriesList'
import styles from './Categories.module.css'
import Header from '../Header/Header';
// import SearchItem from '../Home/SearchItem/SearchItem';
import useUser from '../../hooks/useUser';
import CartService from '../../services/cartService';
import { useState } from 'react';
import { categories, categoryBreadcrumbs } from '../../catalog';
import useCatalogBack from '../../hooks/useCatalogBack';

const rootCategories = categories.filter(category => category.parentId === undefined);

function Categories({category, items = rootCategories}) {
  const [cartData, setCartData] = useState(CartService({isUpdate: false, isInit: false}))

  const user_data = useUser(false)

  const breadcrumbs = categoryBreadcrumbs(category?.id);
  const path = breadcrumbs.slice(0, -1);
  useCatalogBack(path[path.length - 1].to);

  return (
    <div className={styles.Categories}>
      <Header path={path} current={breadcrumbs[breadcrumbs.length - 1].text} cartData={cartData}/>
      {/* <SearchItem/> */}
      <CategoriesList items={items} />
    </div>
  );
}

export default Categories;
