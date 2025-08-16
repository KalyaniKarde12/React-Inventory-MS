import React from 'react';
import { Select } from 'antd';
const { Option } = Select;

const CategoryFilter = ({ selectedCategory, setSelectedCategory, categories }) => {
  return (
    <Select
      value={selectedCategory || ''}
      onChange={(value) => setSelectedCategory(value || null)}
      placeholder="Select category"
      style={{ width: 200 }}
      allowClear
    >
      <Option value="">All Categories</Option>
      {categories.map(cat => (
        <Option key={cat.id} value={cat.id}>{cat.name}</Option>
      ))}
    </Select> 
  );
};

export default CategoryFilter;
