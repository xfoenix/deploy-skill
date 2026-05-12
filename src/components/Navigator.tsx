import { Link, Outlet } from "react-router-dom";

export const Navigator = () => (
    <>
        <div>
            <Link to="/admin">Admin page</Link>
            <Link to="/shop">Shop page</Link>
            <Link to="/">Home</Link>
        </div>
        <Outlet />
    </>
)