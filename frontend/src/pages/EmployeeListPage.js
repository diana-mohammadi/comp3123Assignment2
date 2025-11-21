
import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function EmployeeListPage() {
  const [filters, setFilters] = useState({ department: '', position: '' });
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { logout } = useAuth();


const [debouncedFilters, setDebouncedFilters] = useState(filters);


useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedFilters(filters);
  }, 500); 

  return () => clearTimeout(timer);
}, [filters]);


const { data: employees = [], isLoading } = useQuery({
  queryKey: [
    'employees',
    debouncedFilters.department.trim(),
    debouncedFilters.position.trim(),
  ],

  queryFn: async () => {
    const params = {};
    if (debouncedFilters.department.trim())
      params.department = debouncedFilters.department.trim();
    if (debouncedFilters.position.trim())
      params.position = debouncedFilters.position.trim();

    const endpoint = Object.keys(params).length
      ? '/emp/employees/search'
      : '/emp/employees';

    const res = await api.get(endpoint, { params });
    return res.data;
  },
});


  const deleteEmployee = useMutation({
    mutationFn: async (id) => api.delete('/emp/employees', { params: { eid: id } }),
    onSuccess: () => queryClient.invalidateQueries(['employees']),
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Employees</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <button onClick={() => navigate('/employees/new')}>Add Employee</button>

      <div style={{ marginTop: '1rem' }}>
        <h4>Search</h4>
        <input
          placeholder="Department"
          value={filters.department}
          onChange={(e) => setFilters({ ...filters, department: e.target.value })}
        />
        <input
          placeholder="Position"
          value={filters.position}
          onChange={(e) => setFilters({ ...filters, position: e.target.value })}
        />
      </div>

      <table border="1" width="100%" style={{ marginTop: '1rem' }}>
        <thead>
          <tr>
            <th>First Name</th><th>Last Name</th><th>Email</th>
            <th>Position</th><th>Department</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => {
            const id = emp._id || emp.employee_id;
            return (
              <tr key={id}>
                <td>{emp.first_name}</td>
                <td>{emp.last_name}</td>
                <td>{emp.email}</td>
                <td>{emp.position}</td>
                <td>{emp.department}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => navigate(`/employees/${id}`)}>View</button>
                  <button onClick={() => navigate(`/employees/${id}/edit`)}>Update</button>
                  <button className="danger" onClick={() => deleteEmployee.mutate(id)}>Delete</button>
                </td>

              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
