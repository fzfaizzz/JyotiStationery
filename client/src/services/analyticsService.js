import { supabase } from './supabaseClient';

export const analyticsService = {
  // Fetch dashboard statistics from real Supabase DB
  async getDashboardStats() {
    try {
      const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      const { data: orders } = await supabase.from('orders').select('total_amount, created_at, id, status').order('created_at', { ascending: false });

      const revenue = orders?.reduce((sum, order) => sum + (order.total_amount || 0), 0) || 0;
      const lowStock = products?.filter(i => i.stock < 10) || [];

      return {
        totalProducts: products?.length || 0,
        totalOrders: orders?.length || 0,
        lowStockItems: lowStock.length,
        totalRevenue: revenue,
        recentOrders: orders?.slice(0, 5) || [],
        recentProducts: products?.slice(0, 5) || []
      };
    } catch (err) {
      console.error('Analytics Error:', err);
      return null;
    }
  },

  // Fetch revenue trend data (Basic 7-day implementation)
  async getRevenueTrend() {
    try {
      const { data: orders } = await supabase.from('orders').select('total_amount, created_at');
      if (!orders) return [];

      const last7Days = Array.from({length: 7}, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return d.toLocaleDateString('en-US', { weekday: 'short' });
      }).reverse();

      const trendData = last7Days.map(day => ({ date: day, revenue: 0 }));

      orders.forEach(order => {
        const orderDay = new Date(order.created_at).toLocaleDateString('en-US', { weekday: 'short' });
        const dayReport = trendData.find(d => d.date === orderDay);
        if (dayReport) dayReport.revenue += order.total_amount;
      });

      return trendData;
    } catch (err) {
      return [];
    }
  },

  // Fetch product category breakdown
  async getCategoryStats() {
    try {
      const { data: products } = await supabase.from('products').select('category, price, stock');
      const grouped = {};
      products?.forEach(product => {
        if (!grouped[product.category]) {
          grouped[product.category] = { count: 0, totalValue: 0 };
        }
        grouped[product.category].count++;
        grouped[product.category].totalValue += product.price * product.stock;
      });

      return Object.entries(grouped).map(([category, stats]) => ({
        category,
        products: stats.count,
        inventory_value: stats.totalValue
      }));
    } catch(err) {
      return [];
    }
  },

  // Fetch order status breakdown
  async getOrderStatus() {
    try {
      const { data: orders } = await supabase.from('orders').select('status');
      const grouped = {};
      orders?.forEach(order => {
        grouped[order.status] = (grouped[order.status] || 0) + 1;
      });

      return Object.entries(grouped).map(([status, count]) => ({
        status,
        count
      }));
    } catch(err) {
      return [];
    }
  },

  // Fetch top selling products based on orders
  async getTopProducts() {
    try {
      const { data: orders } = await supabase.from('orders').select('items');
      const productSales = {};
      
      orders?.forEach(order => {
        if(Array.isArray(order.items)) {
          order.items.forEach(item => {
            productSales[item.name] = (productSales[item.name] || 0) + item.quantity;
          });
        }
      });

      return Object.entries(productSales)
        .map(([name, quantity]) => ({ name, quantity }))
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);
    } catch(err) {
      return [];
    }
  }
};
