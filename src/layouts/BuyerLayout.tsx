import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import { pageVariants } from '@/animations/variants';

const BuyerLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white dark:bg-surface-dark flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 md:pt-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="min-h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default BuyerLayout;
