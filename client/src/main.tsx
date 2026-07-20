import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TicketListPage } from './TicketListPage';
import { TicketCreatePage } from './TicketCreatePage';
import { TicketDetailPage } from './TicketDetailPage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <span className="logo">🎫 Ticket Assist</span>
        </header>
        <main className="main">
          <Routes>
            <Route path="/" element={<TicketListPage />} />
            <Route path="/tickets/new" element={<TicketCreatePage />} />
            <Route path="/tickets/:id" element={<TicketDetailPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  </StrictMode>
);
