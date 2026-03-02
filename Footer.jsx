import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white mt-auto">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-blue-400">Tamoor Job Center</h3>
                        <p className="text-gray-400 text-sm">
                            Your trusted platform for the latest government and private jobs in Pakistan. Apply smartly and build your career.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-200">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="/" className="hover:text-white transition">Home</a></li>
                            <li><a href="/jobs" className="hover:text-white transition">All Jobs</a></li>
                            <li><a href="/categories" className="hover:text-white transition">Categories</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-200">Contact</h3>
                        <p className="text-gray-400 text-sm mb-2">Email: support@tamoorjobcenter.pk</p>
                        <p className="text-gray-400 text-sm">Phone: +92 300 1234567</p>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} Tamoor Graphics and Job Center. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
