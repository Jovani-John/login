'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LogOut, ShoppingBag, User, CheckCircle, Package, Heart, Settings, ChevronRight, Award } from 'lucide-react';
import { authService } from '@/lib/api/auth';
import { UserData } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = authService.getToken();
        
        if (!token) {
          router.push('/login');
          return;
        }

        let userData = authService.getUser();

        if (!userData || !userData.email_verified_at) {
          const apiResponse = await authService.getUserData(token);
          
          if (apiResponse.status && apiResponse.data) {
            authService.saveUser(apiResponse.data);
            userData = apiResponse.data;
          } else {
            throw new Error('Invalid API response for user data');
          }
        }

        if (!userData) {
          throw new Error('No user data available');
        }

        setUser(userData);
      } catch (error) {
        console.error('Dashboard: Error during auth init:', error);
        authService.clearAuth();
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, [router]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  const handleLogout = async () => {
    try {
      const token = authService.getToken();
      if (token) {
        await authService.logout(token);
      }
    } catch (error) {
      console.error('Dashboard: Logout error:', error);
    } finally {
      authService.clearAuth();
      router.push('/login');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-white to-secondary/5">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = [
    { label: 'Total Orders', value: '24', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Favorites', value: '12', icon: Heart, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Rewards', value: '350', icon: Award, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const quickActions = [
    {
      title: 'Browse Products',
      description: 'Explore our premium collection',
      icon: ShoppingBag,
      href: '/product/1',
      color: 'text-primary',
      bg: 'bg-primary/5',
    },
    {
      title: 'My Wishlist',
      description: 'Items you love',
      icon: Heart,
      href: '#',
      color: 'text-rose-600',
      bg: 'bg-rose-50',
    },
    {
      title: 'Order History',
      description: 'Track your purchases',
      icon: Package,
      href: '#',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      title: 'Account Settings',
      description: 'Manage your profile',
      icon: Settings,
      href: '#',
      color: 'text-gray-600',
      bg: 'bg-gray-50',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-secondary/5">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 max-w-7xl">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-2xl font-bold text-primary">Dashboard</span>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link
                href="/product/1"
                className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-50 transition-all text-gray-700 hover:text-primary group"
              >
                <ShoppingBag size={20} className="group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline font-medium">Products</span>
              </Link>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-red-50 transition-all text-gray-700 hover:text-red-600 group"
              >
                <LogOut size={20} className="group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-sm border p-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <User size={40} className="text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Welcome Back, {user.name || 'User'}!
                </h1>
                <p className="text-gray-600">
                  Great to have you back. Let's continue shopping!
                </p>
                {user.email_verified_at && (
                  <div className="flex items-center gap-2 text-green-600 mt-3">
                    <CheckCircle size={18} />
                    <span className="text-sm font-medium">Email Verified</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                  <stat.icon size={24} className={stat.color} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Link
                  href={action.href}
                  className="block bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${action.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <action.icon size={24} className={action.color} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {action.title}
                        </h3>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" size={20} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}