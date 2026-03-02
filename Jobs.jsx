import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { Search, MapPin, Building, Briefcase } from 'lucide-react';

const JobCard = ({ job }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-200 p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{job.title}</h3>
            <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-md font-medium shrink-0 ml-2">{job.category}</span>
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
            <Link to={`/jobs/${job._id}`} className="text-blue-600 font-semibold hover:text-blue-800 text-sm flex items-center group">
                Details <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
        </div>
    </div>
);

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);

    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        category: searchParams.get('category') || 'All'
    });

    const categories = ['All', 'FPSC Jobs', 'PPSC Jobs', 'Police Jobs', 'Army Jobs', 'Teaching Jobs', 'Private Jobs'];

    useEffect(() => {
        fetchJobs();
    }, [filters.category]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(`/api/jobs?category=${filters.category}&search=${filters.search}`);
            setJobs(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Browse Jobs</h1>

                {/* Filters and Search */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search jobs by title..."
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={filters.search}
                                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                            />
                        </div>
                        <div className="w-full md:w-64 relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Briefcase className="h-5 w-5 text-gray-400" />
                            </div>
                            <select
                                className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                                value={filters.category}
                                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                            >
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors text-sm">
                            Filter
                        </button>
                    </form>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-gray-500">Loading jobs...</div>
            ) : jobs.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <p className="text-xl text-gray-500 font-medium">No jobs found matching your criteria.</p>
                    <button onClick={() => setFilters({ search: '', category: 'All' })} className="mt-4 text-blue-600 hover:underline">Clear filters</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {jobs.map(job => <JobCard key={job._id} job={job} />)}
                </div>
            )}
        </div>
    );
};

export default Jobs;
