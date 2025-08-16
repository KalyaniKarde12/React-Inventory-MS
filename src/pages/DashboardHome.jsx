// DashboardHome.jsx
import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Table, Tag, Typography, Divider } from 'antd';
import { Pie } from '@ant-design/plots';

const { Title } = Typography;

const DashboardHome = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3030/products')
      .then(res => res.json())
      .then(data => setProducts(data));

    fetch('http://localhost:3030/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const totalProducts = products.length;
  const totalCategories = categories.length;
  const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
  const lowStockProducts = products.filter(p => p.quantity < 5);

  const pieData = categories.map(cat => ({
    type: cat.name,
    value: products.filter(p => String(p.categoryId) === String(cat.id)).length,
  }));

  const pieConfig = {
    appendPadding: 10,
    data: pieData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.9,
    label: {
      type: 'outer',
      content: ({ type, percent }) => `${type}: ${(percent * 100).toFixed(1)}%`,
    },
    interactions: [{ type: 'element-active' }],
  };

  const columns = [
    { title: 'Product', dataIndex: 'name', key: 'name' },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      render: qty => (
        <Tag color={qty < 3 ? 'red' : 'orange'} style={{ fontSize: '14px', padding: '4px 8px' }}>
          {qty}
        </Tag>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      {/* Summary Cards */}
      <Row gutter={16} style={{ marginBottom: 30 }}>
        <Col span={6}>
          <Card bordered hoverable>
            <Title level={5}>Total Products</Title>
            <Title level={3} style={{ margin: 0 }}>{totalProducts}</Title>
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered hoverable>
            <Title level={5}>Total Categories</Title>
            <Title level={3} style={{ margin: 0 }}>{totalCategories}</Title>
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered hoverable>
            <Title level={5}>Total Stock Quantity</Title>
            <Title level={3} style={{ margin: 0 }}>{totalStock}</Title>
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered hoverable>
            <Title level={5}>Low Stock Alerts</Title>
            <Title level={3} style={{ margin: 0 }}>{lowStockProducts.length}</Title>
          </Card>
        </Col>
      </Row>

      {/* Products by Category */}
      <Card bordered hoverable style={{ marginBottom: 30 }}>
        <Title level={4}>Products by Category</Title>
        <Divider style={{ margin: '10px 0' }} />
        <Pie {...pieConfig} />
      </Card>

      {/* Low Stock Table */}
      <Card bordered hoverable>
        <Title level={4}>Low Stock Products</Title>
        <Divider style={{ margin: '10px 0' }} />
        <Table
          dataSource={lowStockProducts}
          columns={columns}
          rowKey="id"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default DashboardHome;
