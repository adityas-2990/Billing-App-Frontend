import React, { useState, useEffect } from 'react';
import { fetchCategories } from '../../service/categoryService';
import CategoryListHorizontal from '../../components/category-list/CategoryListHorizontal';
import './explore.css';

const Explore = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setCategories([]);
      }
    };

    loadCategories();
  }, []);
  return (
    <div className="explore-container text-light">
      <div className="left-column">
        <div className="first-row">
          <CategoryListHorizontal categories={categories} showDelete={false} />
        </div>
        <hr className="horizontal-line"/>
        <div className="second-row" style={{overflowY: 'auto'}}>

        </div>        
      </div>
      <div className="right-column d-flex flex-column">
        <div className="customer-form-container" style={{height: '15%'}}>
        Customer Form
        </div>
        <hr className="my-3 text-light"/>
        <div className="cart-items-container" style={{height: '55%' , overflowY: 'auto'}}>
        Cart Items
        </div>
        <div className="cart-summary-container" style={{height: '30%'}}>
        Cart Summary
        </div>
      </div>
    </div>
  );
}

export default Explore;