import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Briefcase, Users, Plus, Trash2, Edit } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('jobs');

    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);

    const [showAddJob, setShowAddJob] = useState(false);
    const [jobForm, setJobForm] = useState({
        title: '', organization: '', location: '', category: 'Private Jobs', details: '', lastDate: ''
    });

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }
        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const [jobsRes, appsRes] = await Promise.all([
                axios.get('/api/jobs'),
                axios.get('/api/applications', config)
            ]);
            setJobs(jobsRes.data);
            setApplications(appsRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleJobSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('/api/jobs', jobForm, config);
            setShowAddJob(false);
            setJobForm({ title: '', organization: '', location: '', category: 'Private Jobs', details: '', lastDate: '' });
            fetchData();
        } catch (error) {
            alert('Failed to add job');
        }
    };

    const handleDeleteJob = async (id) => {
        if (window.confirm('Delete this job?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`/api/jobs/${id}`, config);
                fetchData();
            } catch (error) {
                alert('Failed to delete job');
            }
        }
    };

    if (!user || user.role !== 'admin') return null;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 shrink-0">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sticky top-6">
                    <div className="text-center mb-6">
                        <h2 className="font-bold text-gray-900 text-lg">Admin Panel</h2>
                        <p className="text-sm text-gray-500">Manage System</p>
                    </div>
                    <nav className="space-y-2">
                        <button onClick={() => setActiveTab('jobs')} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition flex items-center ${activeTab === 'jobs' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}><Briefcase className="h-4 w-4 mr-2" /> Jobs Manager</button>
                        <button onClick={() => setActiveTab('applications')} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition flex items-center ${activeTab === 'applications' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}><Users className="h-4 w-4 mr-2" /> Applications</button>
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
                    {activeTab === 'jobs' && (
                        <div>
                            <div className="flex justify-between items-center mb-6 border-b pb-4">
                                <h2 className="text-2xl font-bold text-gray-900">Manage Jobs</h2>
                                <button onClick={() => setShowAddJob(!showAddJob)} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg text-sm flex items-center">
                                    <Plus className="h-4 w-4 mr-1" /> {showAddJob ? 'Cancel' : 'Post New Job'}
                                </button>
                            </div>

                            {showAddJob && (
                                <div className="mb-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
                                    <h3 className="text-lg font-bold mb-4">Post a Job</h3>
                                    <form onSubmit={handleJobSubmit} className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Title</label>
                                                <input type="text" className="w-full border p-2 rounded" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} required />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Organization</label>
                                                <input type="text" className="w-full border p-2 rounded" value={jobForm.organization} onChange={e => setJobForm({ ...jobForm, organization: e.target.value })} required />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Location</label>
                                                <input type="text" className="w-full border p-2 rounded" value={jobForm.location} onChange={e => setJobForm({ ...jobForm, location: e.target.value })} required />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Category</label>
                                                <select className="w-full border p-2 rounded" value={jobForm.category} onChange={e => setJobForm({ ...jobForm, category: e.target.value })} required>
                                                    <option value="FPSC Jobs">FPSC Jobs</option>
                                                    <option value="PPSC Jobs">PPSC Jobs</option>
                                                    <option value="Police Jobs">Police Jobs</option>
                                                    <option value="Army Jobs">Army Jobs</option>
                                                    <option value="Teaching Jobs">Teaching Jobs</option>
                                                    <option value="Private Jobs">Private Jobs</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Last Date</label>
                                                <input type="date" className="w-full border p-2 rounded" value={jobForm.lastDate} onChange={e => setJobForm({ ...jobForm, lastDate: e.target.value })} required />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-1">Details/Requirements</label>
                                            <textarea rows="4" className="w-full border p-2 rounded" value={jobForm.details} onChange={e => setJobForm({ ...jobForm, details: e.target.value })} required></textarea>
                                        </div>
                                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded font-medium">Publish Job</button>
                                    </form>
                                </div>
                            )}

                            <div className="space-y-3">
                                {jobs.map(job => (
                                    <div key={job._id} className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50">
                                        <div>
                                            <h4 className="font-bold">{job.title}</h4>
                                            <p className="text-sm text-gray-500">{job.organization} - {new Date(job.lastDate).toLocaleDateString()}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => handleDeleteJob(job._id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="h-5 w-5" /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'applications' && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">All Applications</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 text-gray-700">
                                            <th className="p-3 border-b text-sm font-semibold">Applicant Name</th>
                                            <th className="p-3 border-b text-sm font-semibold">CNIC / Phone</th>
                                            <th className="p-3 border-b text-sm font-semibold">Job Title</th>
                                            <th className="p-3 border-b text-sm font-semibold">Org</th>
                                            <th className="p-3 border-b text-sm font-semibold">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applications.map(app => (
                                            <tr key={app._id} className="hover:bg-gray-50">
                                                <td className="p-3 border-b text-sm">{app.user?.name || 'Unknown User'}</td>
                                                <td className="p-3 border-b text-sm">
                                                    <div>{app.user?.cnic || 'N/A'}</div>
                                                    <div className="text-xs text-gray-500">{app.user?.phone}</div>
                                                </td>
                                                <td className="p-3 border-b text-sm font-medium text-blue-600">{app.job?.title || 'Unknown Job'}</td>
                                                <td className="p-3 border-b text-sm text-gray-600">{app.job?.organization}</td>
                                                <td className="p-3 border-b text-sm text-gray-500">{new Date(app.createdAt).toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
