import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { User, FileText, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
    const { user, setUser } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        education: '',
        cvUrl: ''
    });
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Fetch full profile and applications
        const fetchData = async () => {
            setLoading(true);
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data: profile } = await axios.get('/api/auth/profile', config);
                setFormData({
                    name: profile.name,
                    email: profile.email,
                    phone: profile.phone,
                    address: profile.address,
                    education: profile.education,
                    cvUrl: profile.cvUrl || ''
                });

                const { data: apps } = await axios.get('/api/applications/myapplications', config);
                setApplications(apps);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user.token]);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put('/api/auth/profile', formData, config);
            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            setMessage('Profile updated successfully.');
        } catch (error) {
            setMessage('Failed to update profile.');
        }
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    if (loading) return <div className="text-center py-20 text-gray-500">Loading Dashboard...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 shrink-0">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sticky top-6">
                    <div className="text-center mb-6">
                        <div className="bg-blue-100 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-3">
                            <User className="h-8 w-8 text-blue-600" />
                        </div>
                        <h2 className="font-bold text-gray-900 text-lg">{user.name}</h2>
                        <p className="text-sm text-gray-500">CNIC: {user.cnic || 'N/A'}</p>
                    </div>
                    <nav className="space-y-2">
                        <button onClick={() => setActiveTab('profile')} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'profile' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}>My Profile</button>
                        <button onClick={() => setActiveTab('applications')} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'applications' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}>Applied Jobs</button>
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
                    {activeTab === 'profile' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Profile Information</h2>
                            {message && <div className={`p-3 mb-6 rounded-md text-sm ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{message}</div>}

                            <form onSubmit={handleUpdateProfile} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                        <input type="text" name="name" className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50" value={formData.name} onChange={handleChange} required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                        <input type="email" name="email" className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.email} onChange={handleChange} required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                        <input type="text" name="phone" className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.phone} onChange={handleChange} required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Highest Education</label>
                                        <select name="education" className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.education} onChange={handleChange} required>
                                            <option value="Matric">Matric</option>
                                            <option value="Intermediate">Intermediate</option>
                                            <option value="Bachelors">Bachelors</option>
                                            <option value="Masters">Masters</option>
                                            <option value="Phd">Phd</option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Postal Address</label>
                                        <textarea name="address" rows="2" className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.address} onChange={handleChange} required></textarea>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">CV File / Google Drive Link</label>
                                        <input type="text" name="cvUrl" placeholder="https://drive.google.com/..." className="w-full border-gray-300 rounded-md shadow-sm py-2 px-3 border focus:ring-blue-500 focus:border-blue-500" value={formData.cvUrl} onChange={handleChange} />
                                        <p className="mt-1 text-xs text-gray-500">Provide a link to your CV. This will be automatically sent to employers when applying.</p>
                                    </div>
                                </div>
                                <div className="border-t pt-6 flex justify-end">
                                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'applications' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">My Applications</h2>
                            {applications.length === 0 ? (
                                <div className="text-center py-10 bg-gray-50 rounded-lg">
                                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                                    <p className="text-gray-500 font-medium">You haven't applied to any jobs yet.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {applications.map(app => (
                                        <div key={app._id} className="border border-gray-200 rounded-lg p-5 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:bg-gray-50 transition">
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-lg">{app.job?.title || 'Job Unavailable'}</h3>
                                                <p className="text-sm text-gray-600">{app.job?.organization || 'Unknown'}</p>
                                                <div className="flex items-center text-xs text-gray-500 mt-2">
                                                    <Clock className="h-3 w-3 mr-1" /> Applied on: {new Date(app.createdAt).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="flex items-center">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center ${app.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        app.status === 'Accepted' ? 'bg-green-100 text-green-800' :
                                                            app.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                                'bg-blue-100 text-blue-800'
                                                    }`}>
                                                    {app.status === 'Accepted' && <CheckCircle className="h-3 w-3 mr-1" />}
                                                    {app.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
