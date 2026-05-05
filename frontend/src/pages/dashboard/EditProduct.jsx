import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

import api from '../../api/axios.js';
import ProductForm from '../../components/dashboard/ProductForm.jsx';
import Loader from '../../components/common/Loader.jsx';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      await api.put(`/products/${id}`, payload);
      toast.success('Product updated');
      navigate('/dashboard/products');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader full />;
  if (!product) return <div className="text-brand-500">Product not found.</div>;

  return (
    <ProductForm
      initial={product}
      submitLabel="Save changes"
      submitting={submitting}
      onSubmit={handleSubmit}
    />
  );
}
