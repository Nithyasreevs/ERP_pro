import { useState } from 'react';
import { AccountantOverview, AttendancePage, FeesPage, NewAdmissionPage, PersonalPages, RecordExpensePage, RecordPaymentPage, StudentIdCardsPage } from './AccountantPages';
import * as initial from '../../data/accountant';
import { Toast } from '../../components/panel/Shared';

export default function AccountantPanel({ page }) {
  const [payments, setPayments] = useState(initial.initialPayments);
  const [expenses, setExpenses] = useState(initial.initialExpenses);
  const [dayBook, setDayBook] = useState(initial.dayBookInitial);
  const [todos, setTodos] = useState(initial.todos);
  const [toast, setToast] = useState('');
  const common = { payments, setPayments, expenses, setExpenses, dayBook, setDayBook, todos, setTodos, onToast: setToast };
  let content;
  if (page === 'Overview') content = <AccountantOverview {...common} />;
  else if (page === 'Record fee payment') content = <RecordPaymentPage {...common} />;
  else if (page === 'Fees collection') content = <FeesPage {...common} />;
  else if (page === 'Record expense') content = <RecordExpensePage {...common} />;
  else if (page === 'New admission') content = <NewAdmissionPage {...common} />;
  else if (page === 'Student ID cards') content = <StudentIdCardsPage {...common} />;
  else content = <PersonalPages page={page} {...common} />;
  return <>{content}<Toast message={toast} onClose={() => setToast('')} /></>;
}
