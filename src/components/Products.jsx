import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Row, Col, Space } from 'antd';
import * as XLSX from 'xlsx';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import PaginationComponent from './PaginationComponent';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    axios.get('http://localhost:3030/products').then(res => setProducts(res.data));
    axios.get('http://localhost:3030/categories').then(res => setCategories(res.data));
  }, []);

  // Filter products by search and category
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (!selectedCategory || Number(p.categoryId) === Number(selectedCategory))
  );

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleAddEdit = (values) => {
    if (editingProduct) {
      axios.put(`http://localhost:3030/products/${editingProduct.id}`, values).then(() => {
        setProducts(products.map(p => p.id === editingProduct.id ? { ...values, id: editingProduct.id } : p));
        setModalVisible(false);
        setEditingProduct(null);
      });
    } else {
      axios.post('http://localhost:3030/products', values).then(res => {
        setProducts([...products, res.data]);
        setModalVisible(false);
      });
    }
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3030/products/${id}`).then(() => {
      setProducts(products.filter(p => p.id !== id));
    });
  };

  // Export to XLSX
  const exportVisibleData = () => {
    const exportData = filteredProducts.map(p => {
      const category = categories.find(c => Number(c.id) === Number(p.categoryId));
      return {
        ID: p.id,
        Name: p.name,
        Quantity: p.quantity,
        Category: category ? category.name : 'Unknown'
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');
    XLSX.writeFile(workbook, 'products.xlsx');
  };

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + pageSize);

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <Space wrap style={{ width: '100%', justifyContent: 'space-between' }}>
          <Space wrap>
            <SearchBar searchTerm={searchTerm} setSearchTerm={handleSearchChange} />
            <CategoryFilter
              selectedCategory={selectedCategory}
              setSelectedCategory={handleCategoryChange}
              categories={categories}
            />
          </Space>
          <Space>
            <Button onClick={exportVisibleData}>Export to Excel</Button>
            <Button
              type="primary"
              className="bg-dark text-white"
              onClick={() => setModalVisible(true)}
            >
              Add Product
            </Button>
          </Space>
        </Space>
      </div>

      {filteredProducts.length > 0 ? (
        <>
          <Row gutter={[16, 16]}>
            {paginatedProducts.map(product => (
              <Col xs={24} sm={12} md={8} key={product.id}>
                <ProductCard
                  product={product}
                  categories={categories}
                  onEdit={(p) => { setEditingProduct(p); setModalVisible(true); }}
                  onDelete={handleDelete}
                />
              </Col>
            ))}
          </Row>

          <PaginationComponent
            current={currentPage}
            total={filteredProducts.length}
            pageSize={pageSize}
            onChange={setCurrentPage}
          />
        </>
      ) : (
        <p style={{
          textAlign: 'center',
          marginTop: 50,
          fontSize: '18px',
          fontWeight: 500,
          color: '#999'
        }}>
          No products found for the selected search or filter.
        </p>
      )}

      <ProductModal
        visible={modalVisible}
        onCancel={() => { setModalVisible(false); setEditingProduct(null); }}
        onSubmit={handleAddEdit}
        editingProduct={editingProduct}
        categories={categories}
      />
    </div>
  );
};

export default Products;
