import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User as UserIcon, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <Briefcase className="h-8 w-8 text-blue-600" />
                            <span className="text-xl font-bold text-gray-900 hidden sm:block">Tamoor Job Center</span>
                        </Link>
                    </div>
                    <nav className="hidden md:flex space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                        <Link to="/jobs" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Jobs</Link>
                        <Link to="/categories" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Categories</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="relative flex items-center gap-4">
                                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="flex items-center gap-2 text-gray-700 hover:text-blue-600 shrink-0">
                                    <UserIcon className="h-5 w-5" />
                                    <span className="hidden sm:inline">{user.name}</span>
                                </Link>
                                <button onClick={handleLogout} className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm font-medium">
                                    <LogOut className="h-4 w-4" />
                                    <span className="hidden sm:inline">Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <Link to="/login" className="text-gray-700 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-md font-medium text-sm transition">Login</Link>
                                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium text-sm transition shadow-sm">Sign Up</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
