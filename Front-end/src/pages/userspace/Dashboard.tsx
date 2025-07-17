import React from 'react';
import SectionHeader from "@/components/SectionHeader";
import UserDashboard from './UserDashboard';

const Dashboard = () => {
  return (
    <section id="dashboard" className="space-y-6">
      <SectionHeader
        title="Bonjour Sarah ! 👋"
        subtitle="Suivez vos statistiques et votre progression"
        color="orange"
      />
      <UserDashboard />
    </section>
  );
};

export default Dashboard;
