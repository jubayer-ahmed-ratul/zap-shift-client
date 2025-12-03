import React from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery, useQueryClient } from '@tanstack/react-query';

const UsersManagement = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    // Fetch users
    const { data: users = [], isLoading } = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const res = await axiosSecure.get('/users');
            return res.data;
        },
    });

    // Delete user
    const handleDelete = async (id) => {
        if (!window.confirm('Delete this user?')) return;

        await axiosSecure.delete(`/users/${id}`);
        queryClient.invalidateQueries(['users']);
    };

    // Promote user to admin
    const handleMakeAdmin = async (id) => {
        await axiosSecure.patch(`/users/admin/${id}`, { role: 'admin' });
        queryClient.invalidateQueries(['users']);
    };

    // Remove admin role
    const handleRemoveAdmin = async (id) => {
        await axiosSecure.patch(`/users/admin/${id}`, { role: 'user' });
        queryClient.invalidateQueries(['users']);
    };

    if (isLoading) return <div>Loading users...</div>;

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Users: {users.length}</h2>

            <table className="table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, i) => (
                        <tr key={user._id}>
                            <td>{i + 1}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td className="flex gap-2">
                                {user.role !== 'admin' ? (
                                    <button 
                                        onClick={() => handleMakeAdmin(user._id)} 
                                        className="btn btn-success btn-sm"
                                    >
                                        Make Admin
                                    </button>
                                ) : (
                                    <button 
                                        onClick={() => handleRemoveAdmin(user._id)} 
                                        className="btn btn-warning btn-sm"
                                    >
                                        Remove Admin
                                    </button>
                                )}

                                <button 
                                    onClick={() => handleDelete(user._id)} 
                                    className="btn btn-error btn-sm"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UsersManagement;
