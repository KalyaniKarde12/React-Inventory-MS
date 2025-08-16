import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, InputNumber } from 'antd';
const { Option } = Select;

const ProductModal = ({ visible, onCancel, onSubmit, editingProduct, categories }) => {
  const [form] = Form.useForm();

  // Update form values when editingProduct changes
  useEffect(() => {
    if (editingProduct) {
      form.setFieldsValue({
        name: editingProduct.name || '',
        quantity: editingProduct.quantity || 1,
        categoryId: editingProduct.categoryId || null,
        image: editingProduct.image || ''
      });
    } else {
      form.resetFields();
    }
  }, [editingProduct, form]);

  return (
    <Modal
      open={visible}
      title={editingProduct ? 'Edit Product' : 'Add Product'}
      onCancel={onCancel}
      onOk={() => form.submit()}
      destroyOnClose
    >
      <Form
        form={form} // Important: keeps form connected
        layout="vertical"
        onFinish={onSubmit}
      >
        <Form.Item name="name" label="Product Name" rules={[{ required: true, message: 'Please enter product name' }]}>
          <Input />
        </Form.Item>

        <Form.Item name="quantity" label="Quantity" rules={[{ required: true, message: 'Please enter quantity' }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="categoryId" label="Category" rules={[{ required: true, message: 'Please select category' }]}>
          <Select placeholder="Select category">
            {categories.map(cat => (
              <Option key={cat.id} value={cat.id}>{cat.name}</Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="image" label="Image URL" rules={[{ required: true, message: 'Please enter image URL' }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProductModal;
