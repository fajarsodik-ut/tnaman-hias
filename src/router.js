import { renderHome } from './pages/home.js';
import { renderCatalog, initCatalog } from './pages/catalog.js';
import { renderProduct, initProduct } from './pages/product.js';
import { renderCheckout, initCheckout } from './pages/checkout.js';
import { renderAbout } from './pages/about.js';

const routes = [
    { path: '#/', render: () => renderHome() },
    { path: '#/catalog', render: () => renderCatalog(), init: () => initCatalog() },
    { path: '#/product/:id', render: (params) => renderProduct(params.id), init: () => initProduct() },
    { path: '#/checkout', render: () => renderCheckout(), init: () => initCheckout() },
    { path: '#/about', render: () => renderAbout() },
];

export function matchRoute(hash) {
    const cleanHash = hash || '#/';

    for (const route of routes) {
        const pattern = route.path.replace(/:(\w+)/g, '([\\w-]+)');
        const regex = new RegExp(`^${pattern}$`);
        const match = cleanHash.match(regex);

        if (match) {
            const paramNames = [...route.path.matchAll(/:(\w+)/g)].map(m => m[1]);
            const params = {};
            paramNames.forEach((name, i) => {
                params[name] = match[i + 1];
            });
            return { route, params };
        }
    }

    return { route: routes[0], params: {} };
}
