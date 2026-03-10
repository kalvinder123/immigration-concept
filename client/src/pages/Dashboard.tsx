import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { appId, section, step } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate('/login');
      return;
    }
    const fetchStepData = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/questions/${appId}/${section}/${step}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        // Handle your data here...
        setLoading(false);
      } catch (err) {
        console.error("Failed to load step", err);
      }
    };

    fetchStepData();
  }, [appId, section, step, navigate]);

  if (loading) return <div>Loading dashboard Application...</div>;

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-sm uppercase text-gray-500 font-bold">{section?.replace('_', ' ')}</h1>
      <h2 className="text-2xl font-bold mb-6">{step?.replace('-', ' ')}</h2>
      <form className="space-y-4">
        <label className="block text-lg">Question for this step?</label>
        <input type="text" className="w-full border p-2" />
        <button className="bg-[#0D3D38] text-white px-6 py-2 uppercase font-bold">
          Continue
        </button>
      </form>
    </div>
  );
}