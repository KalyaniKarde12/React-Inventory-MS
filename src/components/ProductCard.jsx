import React from 'react';
import { Card, Button } from 'antd';

const ProductCard = ({ product, categories, onEdit, onDelete }) => {
  const categoryName = categories.find(cat => String(cat.id) === String(product.categoryId))?.name || 'Unknown';

  // Low stock settings
  const lowStockThreshold = 5;
  const isLowStock = product.quantity <= lowStockThreshold;

  return (
    <Card
      hoverable
      cover={<img alt={product.name} src={product.image} style={{ height: 200, objectFit: 'cover' }} />}
    >
      <h3>{product.name}</h3>
      
      <p style={{ fontWeight: 'bold', color: isLowStock ? 'red' : 'black' }}>
        Quantity: {product.quantity}
        {isLowStock && <span style={{ marginLeft: 8 }}>⚠ Low Stock</span>}
      </p>
      
      <p>Category: {categoryName}</p>
      
      <Button
        className="btn btn-sm btn-warning me-2"
        onClick={() => onEdit(product)}
        style={{ marginRight: 8 }}
      >
        Edit
      </Button>
      <Button
        className="btn btn-sm btn-danger"
        onClick={() => onDelete(product.id)}
      >
        Delete
      </Button>
    </Card>
  );
};

export default ProductCard;
