
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';

export default function EmployeeFormPage({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = mode === 'edit';

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    position: '',
    salary: '',
    date_of_joining: '',
    department: '',
  });
  const [pictureFile, setPictureFile] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // load existing employee if in edit mode
  useEffect(() => {
    const fetchEmployee = async () => {
      if (isEdit && id) {
        try {
          const res = await api.get(`/emp/employees/${id}`);
          const emp = res.data;
          setForm({
            first_name: emp.first_name || '',
            last_name: emp.last_name || '',
            email: emp.email || '',
            position: emp.position || '',
            salary: emp.salary || '',
            date_of_joining: emp.date_of_joining
              ? emp.date_of_joining.substring(0, 10)
              : '',
            department: emp.department || '',
          });
        } catch (err) {
          setErrorMsg('Failed to load employee.');
        }
      }
    };
    fetchEmployee();
  }, [isEdit, id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setPictureFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // build FormData for file upload
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      data.append(key, value);
    });
    if (pictureFile) {
      data.append('profile_picture', pictureFile);
    }

    try {
      if (isEdit) {
        await api.put(`/emp/employees/${id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/emp/employees', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }
      navigate('/employees');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Save failed');
    }
  };

  return (
    <div className="container">
      <h2>{isEdit ? 'Edit Employee' : 'Add Employee'}</h2>
      {errorMsg && <p style={{ color: 'red' }}>{errorMsg}</p>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          name="first_name"
          placeholder="First Name"
          value={form.first_name}
          onChange={handleChange}
        />
        <input
          name="last_name"
          placeholder="Last Name"
          value={form.last_name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="position"
          placeholder="Position"
          value={form.position}
          onChange={handleChange}
        />
        <input
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date_of_joining"
          value={form.date_of_joining}
          onChange={handleChange}
        />
        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
        />

        <div style={{ marginTop: '0.5rem' }}>
          <label>Profile Picture: </label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>

        <button type="submit" style={{ marginTop: '1rem' }}>
          {isEdit ? 'Update Employee' : 'Create Employee'}
        </button>
      </form>
    </div>
  );
}
