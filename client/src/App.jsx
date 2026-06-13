import { useState } from 'react';
import ProposalForm from './components/ProposalForm';
import Header from './components/Header';

export default function App() {
  return (
    <div>
      <Header />
      <ProposalForm />
    </div>
  );
}
