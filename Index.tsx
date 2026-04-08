import React from 'react';
import { observer } from 'mobx-react-lite';
import { store } from './store';

const Index = () => {
  return (
    <div>
      <button onClick={() => store.setIsResetModalOpen(true)}>Open Reset Modal</button>
    </div>
  );
};

export default observer(Index);