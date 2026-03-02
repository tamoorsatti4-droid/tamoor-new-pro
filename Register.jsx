import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', cnic: '', email: '', password: '', phone: '', address: '', education: ''
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await register(formData);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-gray-900">Create an Account</h2>
                    <p className="mt-2 text-sm text-gray-600">Join to apply for latest jobs easily</p>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    {error && <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm text-center">{error}</div>}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input type="text" name="name" required className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.name} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">CNIC</label>
                            <input type="text" name="cnic" required placeholder="35202-1234567-1" className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.cnic} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" name="email" required className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.email} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input type="text" name="phone" required className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.phone} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input type="password" name="password" required className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.password} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Highest Education</label>
                            <select name="education" required className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.education} onChange={handleChange}>
                                <option value="">Select Education</option>
                                <option value="Matric">Matric</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Bachelors">Bachelors</option>
                                <option value="Masters">Masters</option>
                                <option value="Phd">Phd</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Postal Address</label>
                            <textarea name="address" required rows="2" className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.address} onChange={handleChange}></textarea>
                        </div>
                    </div>

                    <div>
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors mt-4">
                            Create Account
                        </button>
                    </div>
                </form>
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
