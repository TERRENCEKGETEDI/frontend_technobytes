import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import AuthContext from '../context/AuthContext';

const Services = () => {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    category: '',
    contact: ''
  });
  const [editing, setEditing] = useState(null);
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      fetchServices();
    }
  }, [isAuthenticated, navigate]);

  const fetchServices = async () => {
    try {
      const res = await api.get('/services');
      setServices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/services/${editing}`, formData);
        setEditing(null);
      } else {
        await api.post('/services', formData);
      }
      setFormData({
        name: '',
        description: '',
        location: '',
        category: '',
        contact: ''
      });
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  const onEdit = service => {
    setFormData({
      name: service.name,
      description: service.description,
      location: service.location,
      category: service.category,
      contact: service.contact
    });
    setEditing(service._id);
  };

  const onDelete = async id => {
    try {
      await api.delete(`/services/${id}`);
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>South African Services</h1>
      <ul>
        {services.map(service => (
          <li key={service._id}>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <p>Location: {service.location}</p>
            <p>Category: {service.category}</p>
            <p>Contact: {service.contact}</p>
            <button onClick={() => onEdit(service)}>Edit</button>
            <button onClick={() => onDelete(service._id)}>Delete</button>
          </li>
        ))}
      </ul>
      <form onSubmit={onSubmit}>
        <input type="text" name="name" value={formData.name} onChange={onChange} placeholder="Name" required />
        <input type="text" name="description" value={formData.description} onChange={onChange} placeholder="Description" required />
        <input type="text" name="location" value={formData.location} onChange={onChange} placeholder="Location" required />
        <input type="text" name="category" value={formData.category} onChange={onChange} placeholder="Category" required />
        <input type="text" name="contact" value={formData.contact} onChange={onChange} placeholder="Contact" />
        <button type="submit">{editing ? 'Update' : 'Add'} Service</button>
        {editing && <button onClick={() => { setEditing(null); setFormData({ name: '', description: '', location: '', category: '', contact: '' }); }}>Cancel</button>}
      </form>
    </div>
  );
};

export default Services;