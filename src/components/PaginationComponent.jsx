import React from 'react';
import { Pagination } from 'antd';

const PaginationComponent = ({ current, total, pageSize, onChange }) => {
  return (
    <Pagination
      current={current}
      total={total}
      pageSize={pageSize}
      onChange={onChange}
      style={{ marginTop: 20, textAlign: 'center' }}
    />
  );
};

export default PaginationComponent;
