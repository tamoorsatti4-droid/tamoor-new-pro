import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Building, MapPin, Calendar, Briefcase, FileText } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const { data } = await axios.get(`/api/jobs/${id}`);
                setJob(data);
            } catch (error) {
                setMessage('Error loading job details');
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (window.confirm(`Smart Apply: Do you want to submit your application using your saved profile data (CNIC: ${user.cnic})?`)) {
            setApplying(true);
            setMessage('');
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.post('/api/applications', { jobId: id }, config);
                setMessage('Application submitted successfully!');
            } catch (error) {
                setMessage(error.response?.data?.message || 'Failed to apply');
            } finally {
                setApplying(false);
            }
        }
    };

    if (loading) return <div className="text-center py-20 text-gray-500">Loading job details...</div>;
    if (!job) return <div className="text-center py-20 text-red-500">{message}</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-blue-50 to-white px-8 py-10 border-b border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <div className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-semibold mb-4">
                                {job.category}
                            </div>
                            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{job.title}</h1>
                            <div className="flex flex-wrap items-center gap-6 mt-4 text-gray-600">
                                <div className="flex items-center"><Building className="h-5 w-5 mr-2" />{job.organization}</div>
                                <div className="flex items-center"><MapPin className="h-5 w-5 mr-2" />{job.location}</div>
                                <div className="flex items-center"><Calendar className="h-5 w-5 mr-2 text-red-500" />Last Date: {new Date(job.lastDate).toLocaleDateString()}</div>
                            </div>
                        </div>
                        <div className="w-full md:w-auto mt-4 md:mt-0">
                            <button
                                onClick={handleApply}
                                disabled={applying}
                                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all flex items-center justify-center disabled:opacity-50"
                            >
                                {applying ? 'Applying...' : 'Apply Now'}
                            </button>
                        </div>
                    </div>
                </div>

                {message && (
                    <div className={`p-4 text-center font-medium ${message.includes('success') ? 'bg-green-50 text-green-600 border-b border-green-100' : 'bg-red-50 text-red-600 border-b border-red-100'}`}>
                        {message}
                    </div>
                )}

                {/* Details Section */}
                <div className="p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center"><FileText className="h-6 w-6 mr-2 text-blue-600" /> Job Description</h2>
                    <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                        {job.details}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
