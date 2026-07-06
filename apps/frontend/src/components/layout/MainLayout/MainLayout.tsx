import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/layout/Header/Header';
import Sidebar from '@/components/layout/Sidebar/Sidebar';
import { LayoutBody, LayoutRoot, MainContent } from './MainLayout.styles';

const MainLayout: React.FC = () => {
  return (
    <LayoutRoot>
      <Header />
      <LayoutBody>
        <Sidebar />
        <MainContent>
          <Outlet />
        </MainContent>
      </LayoutBody>
    </LayoutRoot>
  );
};

export default MainLayout;
