import React, { useState } from 'react';
import { addCategory } from '../../service/categoryService';
import './CategoryForm.css';

const CategoryForm = ({ onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    bgColor: '#ffffff'
  });
  const [image, setImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const categoryData = new FormData();
    
    Object.keys(formData).forEach(key => {
      categoryData.append(key, formData[key]);
    });

    try {
      await addCategory(categoryData, image);
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        bgColor: '#ffffff'
      });
      setImage(null);
      
      // Reset file input
      const fileInput = document.getElementById('file');
      if (fileInput) fileInput.value = '';

      // Notify parent component of successful submission
      onSubmitSuccess();
    } catch (err) {
      console.error('Error adding category:', err);
      setError(err.response?.data?.message || 'Failed to add category');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="category-form">
      <h2 className="form-title">Add New Category</h2>
      
      <div className="form-group">
        <label htmlFor="name">Category Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          className="form-control"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Category Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          className="form-control"
          rows="3"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="bgColor">Background Color</label>
        <div className="color-picker-container">
          <input
            type="color"
            id="bgColor"
            name="bgColor"
            value={formData.bgColor}
            onChange={handleInputChange}
            className="form-control color-picker"
          />
          <span className="color-value">{formData.bgColor}</span>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="file">Category Image</label>
        <input
          type="file"
          id="file"
          name="file"
          onChange={handleFileChange}
          className="form-control"
          accept="image/*"
          required
        />
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <button 
        type="submit" 
        className="submit-btn" 
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Creating...' : 'Create Category'}
      </button>
    </form>
  );
};

export default CategoryForm;