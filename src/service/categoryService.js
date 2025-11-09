import axios from "axios";

export const addCategory = async (categoryData, file) => {
  try {
    // First, create the category object
    const categoryJson = {
      name: categoryData.get('name'),
      description: categoryData.get('description'),
      bgColor: categoryData.get('bgColor')
    };

    // Create a new FormData instance
    const formData = new FormData();
    // Add the category JSON as a string
    formData.append('category', JSON.stringify(categoryJson));
    // Add the file if it exists
    if (file) {
      formData.append('file', file);
    }

    const response = await axios.post('/api/v1.0/categories', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteCategory = async (categoryId) => {
  try {
    const response = await axios.delete(`/api/v1.0/categories/${categoryId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const fetchCategories = async () => {
  try {
    console.log('Fetching categories...');
    const response = await axios.get('/api/v1.0/categories');
    console.log('Raw API response:', response);
    return response.data; // Return just the data instead of the whole response
  } catch (error) {
    console.error('Error in fetchCategories:', error);
    throw error;
  }
};