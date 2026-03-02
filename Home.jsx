import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Briefcase, MapPin, Building, MessageCircle } from 'lucide-react';

const JobCard = ({ job }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">{job.title}</h3>
            <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full font-medium shrink-0">{job.category}</span>
        </div>
        <div className="space-y-2 mb-6 flex-1">
            <div className="flex items-center text-gray-600 text-sm">
                <Building className="h-4 w-4 mr-2 text-gray-400" />
                <span className="truncate">{job.organization}</span>
            </div>
            <div className="flex items-center text-gray-600 text-sm">
                <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                <span className="truncate">{job.location}</span>
            </div>
        </div>
        <div className="flex justify-between items-center mt-auto border-t pt-4">
            <div className="text-xs text-gray-500">
                Expires: <span className="font-medium text-red-600">{new Date(job.lastDate).toLocaleDateString()}</span>
            </div>
            <Link to={`/jobs/${job._id}`} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                Apply Now
            </Link>
        </div>
    </div>
);

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const { data } = await axios.get('/api/jobs');
                setJobs(data);
            } catch (error) {
                console.error('Error fetching jobs', error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const govJobs = jobs.filter(j => ['FPSC Jobs', 'PPSC Jobs', 'Police Jobs', 'Army Jobs'].includes(j.category)).slice(0, 3);
    const privateJobs = jobs.filter(j => j.category === 'Private Jobs').slice(0, 3);
    const latestJobs = jobs.slice(0, 6);

    return (
        <div className="flex-1 w-full bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Find Your Dream Job in Pakistan</h1>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">Discover thousands of Government and Private sector opportunities. One smart profile, seamless applications.</p>

                    <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-2 bg-white/10 p-2 rounded-xl backdrop-blur-md">
                        <div className="relative flex-1">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search jobs, categories, or organizations..."
                                className="w-full pl-10 pr-3 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Link to={`/jobs?search=${searchTerm}`} className="bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-8 rounded-lg transition shadow-md whitespace-nowrap">
                            Search Jobs
                        </Link>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Categories</h2>
                <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                    {['FPSC Jobs', 'PPSC Jobs', 'Police Jobs', 'Army Jobs', 'Teaching Jobs', 'Private Jobs'].map((cat) => (
                        <Link key={cat} to={`/jobs?category=${cat}`} className="bg-white border border-gray-100 hover:border-blue-500 hover:shadow-md transition rounded-xl p-4 text-center cursor-pointer group">
                            <div className="bg-blue-50 text-blue-600 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Briefcase className="h-6 w-6" />
                            </div>
                            <h3 className="text-sm font-semibold text-gray-800">{cat}</h3>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Latest Jobs */}
            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">Latest Jobs</h2>
                            <p className="text-gray-500 mt-2">Recently posted opportunities across Pakistan.</p>
                        </div>
                        <Link to="/jobs" className="text-blue-600 font-medium hover:text-blue-800">View All &rarr;</Link>
                    </div>

                    {loading ? (
                        <div className="text-center py-12 text-gray-500">Loading jobs...</div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {latestJobs.map(job => <JobCard key={job._id} job={job} />)}
                        </div>
                    )}
                </div>
            </div>

            {/* Government Jobs */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Government Jobs</h2>
                        <p className="text-gray-500 mt-2">Latest openings in federal and provincial departments.</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {govJobs.map(job => <JobCard key={job._id} job={job} />)}
                </div>
            </div>

            {/* Private Jobs */}
            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">Private Sector</h2>
                            <p className="text-gray-500 mt-2">Corporate and multinational job positions.</p>
                        </div>
                        <Link to="/jobs?category=Private Jobs" className="text-blue-600 font-medium hover:text-blue-800">View All &rarr;</Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {privateJobs.map(job => <JobCard key={job._id} job={job} />)}
                    </div>
                </div>
            </div>

            {/* WhatsApp Floating Button */}
            <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 z-50 flex items-center justify-center">
                <MessageCircle className="h-6 w-6" />
            </a>
        </div>
    );
};

export default Home;
