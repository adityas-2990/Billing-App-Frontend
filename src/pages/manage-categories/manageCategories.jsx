import React, { useState, useEffect } from 'react';
import { fetchCategories, deleteCategory } from '../../service/categoryService';
import CategoryForm from '../../components/category-form/CategoryForm';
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
        <h3 className="list-title">Categories ({categories.length})</h3>
        <div className="category-list">
          {categories.length === 0 ? (
            <div className="no-categories">No categories found</div>
          ) : 
            categories.map(category => (
              <div 
                key={category.categoryId} 
                className="category-card"
                style={{ backgroundColor: category.bgColor }}
              >
                <div className="category-image">
                  <img src={category.imgUrl} alt={category.name} />
                </div>
                <div className="category-info">
                  <h4>{category.name}</h4>
                  <p>{category.description}</p>
                  <small className="category-id">ID: {category.categoryId}</small>
                </div>
                <button 
                  className="delete-btn"
                  onClick={() => handleDeleteCategory(category.categoryId)}
                  title="Delete Category"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 448 512" 
                    className="trash-icon"
                    width="16"
                    height="16"
                  >
                    <path fill="currentColor" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"/>
                  </svg>
                </button>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;