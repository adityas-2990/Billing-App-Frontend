import React, { useState, useEffect } from 'react';
import { fetchCategories, deleteCategory } from '../../service/categoryService';
import CategoryForm from '../../components/category-form/CategoryForm';
import CategoryList from '../../components/category-list/CategoryList';
import './manageCategories.css';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      console.log('Categories fetched:', data);
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteCategory(categoryId);
        // Refresh the categories list after successful deletion
        const updatedCategories = await fetchCategories();
        setCategories(Array.isArray(updatedCategories) ? updatedCategories : []);
      } catch (err) {
        console.error('Error deleting category:', err);
        setError(err.response?.data?.message || 'Failed to delete category');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Create FormData to pass the form values
    const categoryData = new FormData();
    
    // Add all form fields
    Object.keys(formData).forEach(key => {
      categoryData.append(key, formData[key]);
    });

    try {
      // Submit the new category with the image
      await addCategory(categoryData, image);
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        bgColor: '#ffffff'
      });
      setImage(null);
      
      // Refresh categories list
      const updatedCategories = await fetchCategories();
      setCategories(Array.isArray(updatedCategories) ? updatedCategories : []);

      // Reset file input
      const fileInput = document.getElementById('file');
      if (fileInput) fileInput.value = '';
    } catch (err) {
      console.error('Error adding category:', err);
      setError(err.response?.data?.message || 'Failed to add category');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="category-container text-light">
      <div className="left-column">
        <CategoryForm onSubmitSuccess={loadCategories} />
      </div>

      <div className="right-column">
        <CategoryList categories={categories} onDelete={handleDeleteCategory} />
      </div>
    </div>
  );
};

export default ManageCategories;