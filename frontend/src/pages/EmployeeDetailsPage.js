
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';

const BACKEND_BASE =
  process.env.REACT_APP_BACKEND_BASE_URL || 'http://localhost:5001';

export default function EmployeeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const res = await api.get(`/emp/employees/${id}`);
        setEmployee(res.data);
      } catch (err) {
        setErrorMsg('Failed to load employee');
      }
    };
    loadEmployee();
  }, [id]);

  if (errorMsg) return <p>{errorMsg}</p>;
  if (!employee) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>Employee Details</h2>
      <p><b>First Name:</b> {employee.first_name}</p>
      <p><b>Last Name:</b> {employee.last_name}</p>
      <p><b>Email:</b> {employee.email}</p>
      <p><b>Position:</b> {employee.position}</p>
      <p><b>Salary:</b> {employee.salary}</p>
      <p><b>Date of Joining:</b> {new Date(employee.date_of_joining).toDateString()}</p>
      <p><b>Department:</b> {employee.department}</p>

      {employee.profile_picture && (
        <div style={{ marginTop: '1rem' }}>
          <b>Profile Picture:</b>
          <br />
          <img
            src={`${BACKEND_BASE}${employee.profile_picture}`}
            alt="Profile"
            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
          />
        </div>
      )}

      <button style={{ marginTop: '1rem' }} onClick={() => navigate('/employees')}>
        Back to List
      </button>
    </div>
  );
}
