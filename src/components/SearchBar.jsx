import React from 'react';
import { Input } from 'antd';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <Input
      placeholder="Search products..."
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
      style={{ width: 300, marginBottom: 20 }}
    />
  );
};

export default SearchBar;
