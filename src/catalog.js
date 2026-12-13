export const categories = [
    {id: 6, text: 'Ароматизаторы', img: 'Жидкость-new'},
    {id: 1, text: 'JUUL Type', img: 'JOOL-Type-new'},
    {id: 2, text: 'Pod Системы', img: 'Pod-new'},
    {id: 3, text: 'Аккумуляторы', img: 'Аккумуляторы-new'},
    {id: 4, text: 'Аксессуары', img: 'Акксесуары-new'},
    {id: 5, text: 'Жевательный табак', img: 'Жевательный-табак-new'},
    {id: 7, text: 'Одноразовые системы', img: 'Одноразовые-системы-new'},
    {id: 8, text: 'Расходники', img: 'Расходники-new'},
    {id: 9, text: 'Устройства', img: 'Устройства-new'},
    {id: 10, text: 'Атомайзеры', img: 'Атомайзеры-new'},
    {id: 'snt', text: 'СНТ', images: {light: '01-heated-tobacco-light.webp', dark: '01-heated-tobacco-dark.webp'}},
    {id: 13, parentId: 'snt', text: 'Аксессуары', images: {light: '04-accessories-light.webp', dark: '04-accessories-dark.webp'}},
    {id: 12, parentId: 'snt', text: 'Стики', images: {light: '03-sticks-light.webp', dark: '03-sticks-dark.webp'}},
    {id: 11, parentId: 'snt', text: 'Устройства', images: {light: '02-devices-light.webp', dark: '02-devices-dark.webp'}},
];

const home = {text: 'Главная', to: '/home'};
const catalog = {text: 'Каталог', to: '/home/categories'};

export function categoryUrl(id) {
    return `${catalog.to}/${id}`;
}

export function categoryBreadcrumbs(id) {
    if (id === undefined) return [home, catalog];

    const category = categories.find(category => String(category.id) === String(id));
    if (!category) return [home];

    return [...categoryBreadcrumbs(category.parentId), {text: category.text, to: categoryUrl(category.id)}];
}
