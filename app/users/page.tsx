"use client";

import { useEffect, useState } from "react";
import { fetchUsers } from "@/lib/api";
import { User } from "@/types/user";
import UserCard from "@/components/usercard";
import SearchBar from "@/components/searchbar";
import Filter from "@/components/filter";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  useEffect(() => {
    let result = users;

    if (search) {
      result = result.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filter) {
      result = result.filter((user) =>
        user.company.name.includes(filter)
      );
    }

    setFilteredUsers(result);
  }, [search, filter, users]);

  // UI States
  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">Users Directory</h1>
        <p className="text-gray-600">Total users: {filteredUsers.length}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <SearchBar search={search} setSearch={setSearch} />
        </div>
        <Filter filter={filter} setFilter={setFilter} />
      </div>

      {filteredUsers.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-8">No users found</p>
      )}
    </div>
  );
}