import Categories from './Categories/Categories'
import Category from './Category/Category'
import App from './Home/App'

import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import Product from './Product/Product'
import Cart from './Cart/Cart'
import OrderHistory from './OrderHistory/OrderHistory'
import Account from './Account/Account'
import ProductSearch from './ProductSearch/ProductSearch'
import InfoPage from './InfoPage/InfoPage'
import { categories } from '../catalog'

function CategoryRoute() {
    const {id} = useParams();
    const category = categories.find(category => String(category.id) === id);

    if (!category) return <div>Категория не найдена</div>;

    const children = categories.filter(child => child.parentId === category.id);
    return children.length ? <Categories category={category} items={children} /> : <Category key={id} category={category} />;
}

const Router = () => {
    return <BrowserRouter>
        <Routes>
            <Route element={<App />} path='/home' />
            <Route element={<Cart />} path='/cart' />
            <Route element={<Account />} path='/account' />
            <Route element={<OrderHistory />} path='/history' />
            <Route element={<Categories />} path='/home/categories/' />
            <Route element={<CategoryRoute />} path='/home/categories/:id' />
            <Route element={<Product />} path='/home/categories/:id/product' />
            <Route element={<ProductSearch />} path='/home/product' />
            <Route element={<InfoPage />} path='/home/infopage' />
            <Route path='*' element={<div>  Not found  </div>} />
            {/* <Route element={<Cart />} path='/cart/:variant_id' /> */}
        </Routes>
    </BrowserRouter>
}

export default Router
