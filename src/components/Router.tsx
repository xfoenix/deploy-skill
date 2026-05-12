import { createBrowserRouter } from 'react-router-dom'
import { Navigator } from './Navigator';
import { AdminPage } from '@pages/AdminPage';
import { ShopPage } from '@pages/ShopPage';


export const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigator />,
        children: [
            {
                path: '/admin',
                element: <AdminPage />
            },
            {
                path: '/shop',
                element: <ShopPage />
            }
        ]
    }
])
