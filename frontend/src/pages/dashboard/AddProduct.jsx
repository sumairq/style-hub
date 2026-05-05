import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import api from '../../api/axios.js';
import ProductForm from '../../components/dashboard/ProductForm.jsx';

export default function AddProduct() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      await api.post('/products', payload);
      toast.success('Product created');
      navigate('/dashboard/products');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return <ProductForm submitLabel="Create product" submitting={submitting} onSubmit={handleSubmit} />;
}
