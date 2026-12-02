
import { useEffect, useState } from "react";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./services/userService";

import Sidebar from "./components/Sidebar";
import UserForm from "./components/UserForm";

import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Search,
} from "lucide-react";

function App() {
  // States
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 10;

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add User
  const handleUserAdded = async (user) => {
    try {
      await createUser(user);
      await fetchUsers();
      setCurrentPage(1);
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  // Update User
  const handleUserUpdated = async (id, user) => {
    try {
      await updateUser(id, user);
      setEditingUser(null);
      await fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  // Delete User
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id);
        await fetchUsers();
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }
  };

  // Statistics Cards
  const statCards = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      bg: "bg-blue-50",
      text: "text-blue-600",
    },
    {
      title: "Active Users",
      value: users.length,
      icon: UserCheck,
      bg: "bg-green-50",
      text: "text-green-600",
    },
    {
      title: "Inactive Users",
      value: 0,
      icon: UserX,
      bg: "bg-gray-100",
      text: "text-gray-500",
    },
    {
      title: "Administrators",
      value: 1,
      icon: ShieldCheck,
      bg: "bg-purple-50",
      text: "text-purple-600",
    },
  ];

  // Get Unique Cities
  const cities = [
    ...new Set(users.map((user) => user.city).filter(Boolean)),
  ].sort();

  // Search and City Filter
  const filteredUsers = users.filter((user) => {
    const name = (user.name || "").toLowerCase();
    const email = (user.email || "").toLowerCase();
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      name.includes(search) || email.includes(search);

    const matchesCity =
      selectedCity === "All" || user.city === selectedCity;

    return matchesSearch && matchesCity;
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredUsers.length / usersPerPage
  );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  // Reset to page 1 if current page exceeds available pages
  const safePage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const displayedUsers = filteredUsers.slice(
    (safePage - 1) * usersPerPage,
    safePage * usersPerPage
  );

  return (
    <div className="flex min-h-screen bg-[#F5F6FA]">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <h1 className="text-2xl font-bold text-[#20243A]">
              User Management
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Manage website users and their information.
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="relative p-2 text-gray-500 hover:bg-white rounded-lg">
              <span className="text-xl">🔔</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-purple-600 rounded-full"></span>
            </button>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold">
                A
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Admin
                </p>

                <p className="text-xs text-gray-500">
                  Super Admin
                </p>
              </div>

            </div>
          </div>

        </header>

        {/* Statistics Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-4">

                  <div className={`${stat.bg} ${stat.text} p-3 rounded-xl`}>
                    <Icon size={23} />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      {stat.title}
                    </p>

                    <h2 className="text-2xl font-bold text-[#20243A] mt-1">
                      {stat.value}
                    </h2>
                  </div>

                </div>
              </div>
            );
          })}

        </section>

        {/* User Form */}
        <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">

          <UserForm
            onUserAdded={handleUserAdded}
            editingUser={editingUser}
            onUserUpdated={handleUserUpdated}
            onCancelEdit={() => setEditingUser(null)}
          />

        </section>

        {/* Users Table */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

          {/* Table Header */}
          <div className="p-6 border-b border-gray-100">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

              <div>
                <h2 className="text-lg font-bold text-[#20243A]">
                  All Users
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Manage and view all registered users.
                </p>
              </div>

              {/* Search and City Filter */}
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">

                {/* Search Input */}
                <div className="relative w-full sm:w-72">

                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />

                </div>

                {/* City Filter */}
                <select
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full sm:w-44 px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                >
                  <option value="All">
                    All Cities
                  </option>

                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}

                </select>

              </div>
            </div>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">

                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Age</th>
                  <th className="px-6 py-4">City</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {displayedUsers.length === 0 ? (

                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-10 text-gray-400"
                    >
                      {users.length === 0
                        ? "No users found."
                        : "No matching users found."}
                    </td>
                  </tr>

                ) : (

                  displayedUsers.map((user) => (

                    <tr
                      key={user._id}
                      className="hover:bg-gray-50 transition"
                    >

                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-800">
                          {user.name}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-500">
                        {user.email}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {user.age}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {user.city}
                      </td>

                      <td className="px-6 py-4">

                        <div className="flex justify-center gap-2">

                          <button
                            onClick={() => setEditingUser(user)}
                            className="px-3 py-1.5 text-xs font-medium bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(user._id)}
                            className="px-3 py-1.5 text-xs font-medium bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>
          </div>

          {/* Pagination Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-gray-100">

            <p className="text-sm text-gray-500">

              Showing{" "}
              {filteredUsers.length === 0
                ? 0
                : (safePage - 1) * usersPerPage + 1}

              {" "}to{" "}

              {Math.min(
                safePage * usersPerPage,
                filteredUsers.length
              )}

              {" "}of{" "}

              {filteredUsers.length} users

            </p>

            <div className="flex items-center gap-2">

              {/* Previous Button */}
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.max(prev - 1, 1))
                }
                disabled={safePage === 1}
                className="px-3 py-2 text-sm rounded-lg border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>

              {/* Page Number */}
              <span className="px-3 py-2 text-sm font-semibold text-purple-700 bg-purple-50 rounded-lg">
                {safePage} / {Math.max(totalPages, 1)}
              </span>

              {/* Next Button */}
              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(prev + 1, totalPages)
                  )
                }
                disabled={safePage >= totalPages}
                className="px-3 py-2 text-sm rounded-lg border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>

            </div>
          </div>

        </section>

      </main>
    </div>
  );
}

export default App;
