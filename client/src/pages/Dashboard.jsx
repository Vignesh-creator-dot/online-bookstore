
import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Navbar from '../components/home/Navbar';

import {
  MdOutlineLibraryBooks,
  MdOutlineAddBox,
  MdOutlinePeople,
  MdOutlineManageAccounts
} from 'react-icons/md';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const [stats, setStats] = useState({
    totalBooks: 0,
    totalUsers: 0,
    totalAdmins: 0
  });

  const [recentBooks, setRecentBooks] = useState([]);
  const [loadingStats, setLoadingStats] = useState(false);
  const [statsError, setStatsError] = useState('');

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;

    const fetchDashboardStats = async () => {
      try {
        setLoadingStats(true);
        setStatsError('');

        const token = localStorage.getItem('token');

        const response = await fetch(
          'https://online-bookstore-9kw3.onrender.com/api/v1/admin/stats',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch statistics');
        }

        setStats(data.stats);
        setRecentBooks(data.recentBooks || []);

      } catch (error) {
        setStatsError(error.message);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchDashboardStats();

  }, [isAdmin]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar />

      <main className="max-w-7xl mx-auto px-5 py-10">

        {/* Welcome Section */}
        <div className="mb-8">
          <p className="text-indigo-600 font-semibold uppercase text-sm tracking-wider">
            {isAdmin ? 'Admin Panel' : 'User Panel'}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Welcome, {user.name}!
          </h1>

          <p className="text-gray-500 mt-2">
            {isAdmin
              ? 'Manage your BookStore and keep everything organized.'
              : 'Explore your BookStore and discover amazing books.'}
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm mb-8">
          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
              <MdOutlineManageAccounts className="text-4xl text-indigo-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {user.name}
              </h2>

              <p className="text-gray-500">{user.email}</p>

              <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full capitalize">
                {user.role}
              </span>
            </div>

          </div>
        </div>

        {/* Admin Statistics */}
        {isAdmin && (
          <section className="mb-10">

            <h2 className="text-2xl font-bold text-gray-900 mb-5">
              Dashboard Overview
            </h2>

            {loadingStats ? (
              <p className="text-gray-500">Loading statistics...</p>
            ) : statsError ? (
              <p className="text-red-500">{statsError}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

                <div className="bg-white p-6 rounded-2xl border shadow-sm">
                  <p className="text-gray-500">Total Books</p>
                  <h3 className="text-3xl font-bold text-indigo-600 mt-2">
                    {stats.totalBooks}
                  </h3>
                </div>

                <div className="bg-white p-6 rounded-2xl border shadow-sm">
                  <p className="text-gray-500">Total Users</p>
                  <h3 className="text-3xl font-bold text-green-600 mt-2">
                    {stats.totalUsers}
                  </h3>
                </div>

                <div className="bg-white p-6 rounded-2xl border shadow-sm">
                  <p className="text-gray-500">Total Admins</p>
                  <h3 className="text-3xl font-bold text-purple-600 mt-2">
                    {stats.totalAdmins}
                  </h3>
                </div>

              </div>
            )}

            {/* Recent Books */}
            {!loadingStats && !statsError && (
              <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mt-8">

                <h3 className="text-xl font-bold text-gray-900 mb-5">
                  Recently Added Books
                </h3>

                {recentBooks.length === 0 ? (
                  <p className="text-gray-500">No books available.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">

                      <thead>
                        <tr className="border-b text-gray-500 text-sm">
                          <th className="py-3 pr-4">Book Title</th>
                          <th className="py-3 pr-4">Author</th>
                          <th className="py-3">Genre</th>
                        </tr>
                      </thead>

                      <tbody>
                        {recentBooks.map((book) => (
                          <tr
                            key={book._id}
                            className="border-b last:border-0"
                          >
                            <td className="py-4 pr-4 font-medium text-gray-800">
                              {book.title}
                            </td>

                            <td className="py-4 pr-4 text-gray-600">
                              {book.author}
                            </td>

                            <td className="py-4 text-gray-600">
                              {book.genre || 'N/A'}
                            </td>
                          </tr>
                        ))}
                      </tbody>

                    </table>
                  </div>
                )}

              </div>
            )}

          </section>
        )}

        {/* Dashboard Actions */}
        <h2 className="text-2xl font-bold text-gray-900 mb-5">
          {isAdmin ? 'Admin Controls' : 'Explore BookStore'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Browse Books */}
          <Link
            to="/"
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <MdOutlineLibraryBooks className="text-4xl text-indigo-600 mb-4" />

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Browse Books
            </h3>

            <p className="text-gray-500 text-sm">
              Explore, search and discover books in our collection.
            </p>
          </Link>

          {/* Admin Only */}
          {isAdmin && (
            <>
              <Link
                to="/create"
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <MdOutlineAddBox className="text-4xl text-indigo-600 mb-4" />

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Add New Book
                </h3>

                <p className="text-gray-500 text-sm">
                  Add new books to your bookstore collection.
                </p>
              </Link>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <MdOutlinePeople className="text-4xl text-indigo-600 mb-4" />

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  User Management
                </h3>

                <p className="text-gray-500 text-sm">
                  Manage registered users. User management functionality will be added next.
                </p>
              </div>
            </>
          )}

        </div>

      </main>
    </div>
  );
};

export default Dashboard;
