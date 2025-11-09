import { Link } from 'react-router-dom';
import './menubar.css';

const Menubar = () => {
  return (
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-2">
   
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse p-2" id="navbarNav">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/explore">Explore</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/manage-items">Manage Items</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/manage-categories">Manage Categories</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/manage-users">Manage Users</Link>
            </li>
        </ul>
        Add Dropdown for User Profile
        <div className="dropdown">
            <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                User
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                <li><a className="dropdown-item" href="#">Profile</a></li>
                <li><a className="dropdown-item" href="#">Settings</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="#">Logout</a></li>
            </ul>
        </div>
    </div>
</nav>
  );
}

export default Menubar;