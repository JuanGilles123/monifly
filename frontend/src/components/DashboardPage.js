import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoniFlyLogo } from './Logo';
import apiClient from '../api/axiosConfig';
import AddTransactionModal from './AddTransactionModal';
import ProfilePage from './ProfilePage';
import { formatCurrency } from '../utils/formatting';
import LoadingScreen from './LoadingScreen'; // Importamos la pantalla de carga

// ... (Iconos sin cambios) ...
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;
const UserCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0012 11z" clipRule="evenodd" /></svg>;

// --- Variantes de Animación ---
const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5 } } };

// --- Componentes del Dashboard ---
const Header = ({ user, handleLogout, navigateToProfile }) => ( <header className="flex justify-between items-center p-2 sm:p-4 bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg"> <div className="flex items-center"> <MoniFlyLogo size={50} /> </div> <div className="flex items-center space-x-2 sm:space-x-6"> <div className="relative hidden md:block"> <SearchIcon /> <input type="text" placeholder="Buscar..." className="bg-white/50 border border-white/30 rounded-full py-2 pl-10 pr-4 w-64 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" /> </div> <button className="p-2 rounded-full hover:bg-white/20"><BellIcon /></button> <button onClick={navigateToProfile} className="flex items-center group"> <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/50 overflow-hidden mr-2 sm:mr-3 group-hover:ring-2 ring-monifly-light-blue transition"> {user.profile_picture_url ? ( <img src={user.profile_picture_url} alt="Foto de perfil" className="w-full h-full object-cover" /> ) : ( <UserCircleIcon /> )} </div> <div className="hidden sm:block"> <p className="font-semibold text-gray-800 text-left">{user?.username}</p> <p className="text-xs text-gray-500 text-left">{user?.email}</p> </div> </button> <button onClick={handleLogout} className="hidden sm:flex items-center p-2 text-gray-600 hover:text-red-500 transition" title="Cerrar Sesión"> <LogoutIcon /> </button> </div> </header> );
const BalanceCard = ({ balance, onAddTransaction }) => ( <motion.div variants={itemVariants} className="bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-6 text-center"> <h2 className="text-lg font-semibold text-gray-600">Balance Total</h2> <p className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">{formatCurrency(balance, 'COP')}</p> <button onClick={onAddTransaction} className="mt-6 w-full py-3 font-semibold text-white bg-monifly-dark-teal rounded-lg hover:opacity-90 transition shadow-md"> + Añadir Transacción </button> </motion.div> );
const WalletsCard = () => ( <motion.div variants={itemVariants} className="bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-6"> <h2 className="text-lg font-semibold text-gray-600 mb-4">Bolsillos</h2> <div className="space-y-2 text-center text-gray-500"> <p>(Próximamente)</p> </div> </motion.div> );
const ChartCard = () => ( <motion.div variants={itemVariants} className="bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-6 lg:col-span-2"> <h2 className="text-lg font-semibold text-gray-600 mb-4">Ingresos y Gastos</h2> <div className="h-48 flex items-center justify-center text-gray-500"> <p>(Gráfico Próximamente)</p> </div> </motion.div> );
const RecentActivitiesTable = ({ transactions, isLoading }) => ( <motion.div variants={itemVariants} className="bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-6 lg:col-span-3"> <h2 className="text-lg font-semibold text-gray-600 mb-4">Actividad Reciente</h2> <div className="overflow-x-auto"> <table className="w-full text-left"> <thead><tr className="text-sm text-gray-500"><th className="py-2 px-4">Actividad</th><th className="py-2 px-4">Monto</th><th className="py-2 px-4">Tipo</th><th className="py-2 px-4">Fecha</th></tr></thead> <tbody> {isLoading ? ( <tr><td colSpan="4" className="text-center py-4">Cargando...</td></tr> ) : transactions.length > 0 ? ( transactions.map(tx => ( <tr key={tx.id} className="border-b border-white/20"> <td className="py-3 px-4 font-semibold text-gray-800">{tx.description}</td> <td className={`py-3 px-4 font-semibold ${tx.type === 'INCOME' ? 'text-green-500' : 'text-red-500'}`}> {tx.type === 'INCOME' ? '+' : '-'}{formatCurrency(tx.amount, 'COP')} </td> <td className="py-3 px-4"> <span className={`px-2 py-1 text-xs rounded-full ${tx.type === 'INCOME' ? 'text-green-800 bg-green-200' : 'text-red-800 bg-red-200'}`}> {tx.type === 'INCOME' ? 'Ingreso' : 'Gasto'} </span> </td> <td className="py-3 px-4 text-gray-500">{new Date(tx.date).toLocaleDateString()}</td> </tr> )) ) : ( <tr><td colSpan="4" className="text-center py-4">No hay transacciones todavía. ¡Añade una!</td></tr> )} </tbody> </table> </div> </motion.div> );

// --- COMPONENTE PRINCIPAL DEL DASHBOARD ---
export default function DashboardPage({ user, handleLogout }) {
  const [activePage, setActivePage] = useState('dashboard');
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/dashboard-data/');
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const navigateToProfile = () => {
    setIsPageLoading(true);
    setTimeout(() => {
      setActivePage('profile');
      setIsPageLoading(false);
    }, 1000); // 1 segundo de carga simulada
  };

  const navigateToDashboard = () => {
    setActivePage('dashboard');
  };

  const renderContent = () => {
    if (isLoading && !dashboardData) {
        return <div className="text-center text-white p-10">Cargando dashboard...</div>;
    }
    
    switch (activePage) {
      case 'profile':
        return <ProfilePage user={user} navigateToDashboard={navigateToDashboard} />;
      case 'dashboard':
      default:
        return (
          <motion.main 
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="lg:col-span-1 flex flex-col space-y-6">
              <BalanceCard balance={dashboardData?.total_balance || 0} onAddTransaction={() => setIsModalOpen(true)} />
              <WalletsCard />
            </motion.div>
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <ChartCard />
            </motion.div>
            <RecentActivitiesTable transactions={dashboardData?.recent_transactions || []} isLoading={isLoading} />
          </motion.main>
        );
    }
  };

  if (isPageLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen w-full bg-cover bg-center p-4" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=2670&auto-format&fit-crop)'}}>
      <AnimatePresence>
        {isModalOpen && <AddTransactionModal onClose={() => setIsModalOpen(false)} onTransactionAdded={fetchDashboardData} />}
      </AnimatePresence>
      <div className="flex flex-col space-y-6">
        <Header user={user} handleLogout={handleLogout} navigateToProfile={navigateToProfile} />
        {renderContent()}
      </div>
    </div>
  );
}
