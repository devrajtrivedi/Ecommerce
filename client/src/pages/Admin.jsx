import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, createProduct, deleteProduct } from '../redux/productSlice';
import { fetchAllOrders, updateOrderStatus } from '../redux/orderSlice';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const Admin = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const { products, loading: productsLoading } = useSelector(state => state.product);
  const { orders, allOrdersLoading } = useSelector(state => state.order);

  useEffect(() => {
    dispatch(fetchProducts({}));
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id))
        .unwrap()
        .then(() => {
          toast.success('Product deleted');
          dispatch(fetchProducts({}));
        })
        .catch(err => toast.error(err || 'Failed to delete'));
    }
  };

  const handleUpdateOrderStatus = (id, status) => {
    dispatch(updateOrderStatus({ id, status }))
      .unwrap()
      .then(() => toast.success('Order status updated'))
      .catch(err => toast.error(err || 'Failed to update'));
  };

  const DashboardStats = () => {
    const totalRevenue = orders?.reduce((acc, order) => acc + order.totalAmount, 0) || 0;
    const pendingOrders = orders?.filter(o => o.status === 'Processing').length || 0;
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
        <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <p className="text-slate-400 text-sm mb-1 relative z-10">Total Revenue</p>
          <h3 className="font-heading text-3xl font-bold text-white relative z-10">${totalRevenue.toFixed(2)}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-success/10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <p className="text-slate-400 text-sm mb-1 relative z-10">Total Orders</p>
          <h3 className="font-heading text-3xl font-bold text-white relative z-10">{orders?.length || 0}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <p className="text-slate-400 text-sm mb-1 relative z-10">Total Products</p>
          <h3 className="font-heading text-3xl font-bold text-white relative z-10">{products?.length || 0}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <p className="text-slate-400 text-sm mb-1 relative z-10">Pending Orders</p>
          <h3 className="font-heading text-3xl font-bold text-white relative z-10">{pendingOrders}</h3>
        </div>
      </div>
    );
  };

  const AddProduct = () => {
    const [formData, setFormData] = useState({
      title: '', price: '', description: '', category: 'Electronics', stock: '', brand: '', discount: '0'
    });
    const [imageFiles, setImageFiles] = useState([]);
    
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleImageChange = (e) => setImageFiles(Array.from(e.target.files));
    
    const handleSubmit = (e) => {
      e.preventDefault();
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      imageFiles.forEach(file => data.append('images', file));
      
      dispatch(createProduct(data))
        .unwrap()
        .then(() => {
          toast.success('Product created successfully');
          setActiveTab('products');
          dispatch(fetchProducts({}));
        })
        .catch(err => toast.error(err || 'Failed to create product'));
    };

    return (
      <div className="glass rounded-3xl p-8 border border-white/5 shadow-xl max-w-4xl animate-fade-in">
        <h2 className="font-heading text-2xl font-bold text-white mb-6">Create New Product</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Brand</label>
              <input type="text" name="brand" value={formData.brand} onChange={handleChange} required className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Price ($)</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} required className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Discount (%)</label>
              <input type="number" name="discount" value={formData.discount} onChange={handleChange} className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Stock</label>
              <input type="number" name="stock" value={formData.stock} onChange={handleChange} required className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none appearance-none">
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Home & Living">Home & Living</option>
                <option value="Sports">Sports</option>
                <option value="Books">Books</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Product Images</label>
              <input type="file" multiple accept="image/*" onChange={handleImageChange} required className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-2.5 text-white file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark transition-all cursor-pointer" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-slate-400 mb-2 font-medium">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required rows="4" className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none resize-none"></textarea>
          </div>
          
          <button type="submit" className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-bold hover:shadow-lg hover:shadow-primary/25 transition-all">
            Create Product
          </button>
        </form>
      </div>
    );
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <DashboardStats />;
      case 'add-product':
        return <AddProduct />;
      case 'products':
        return (
          <div className="glass rounded-3xl p-6 border border-white/5 shadow-xl animate-fade-in overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-heading text-2xl font-bold text-white">Manage Products</h2>
              <button onClick={() => setActiveTab('add-product')} className="bg-primary/20 text-primary-light hover:bg-primary/30 px-4 py-2 rounded-xl transition-colors font-medium">
                + Add New
              </button>
            </div>
            
            {productsLoading ? <Loader /> : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 text-sm">
                      <th className="pb-3 px-4 font-medium">Product</th>
                      <th className="pb-3 px-4 font-medium">Category</th>
                      <th className="pb-3 px-4 font-medium">Price</th>
                      <th className="pb-3 px-4 font-medium">Stock</th>
                      <th className="pb-3 px-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products?.map(product => (
                      <tr key={product._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded bg-surface overflow-hidden">
                              <img src={product.images?.[0]?.url || 'https://placehold.co/40x40/1e293b/a78bfa?text=P'} alt="" className="w-full h-full object-cover" />
                            </div>
                            <Link to={`/product/${product._id}`} className="font-medium text-white hover:text-primary-light line-clamp-1">{product.title}</Link>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-slate-300 text-sm">{product.category}</td>
                        <td className="py-4 px-4 text-slate-300">${product.price.toFixed(2)}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${product.stock > 0 ? 'bg-success/20 text-success' : 'bg-error/20 text-error'}`}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button onClick={() => handleDeleteProduct(product._id)} className="text-error hover:text-red-400 p-2 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      case 'orders':
        return (
          <div className="glass rounded-3xl p-6 border border-white/5 shadow-xl animate-fade-in overflow-hidden">
            <h2 className="font-heading text-2xl font-bold text-white mb-6">Manage Orders</h2>
            
            {allOrdersLoading ? <Loader /> : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 text-sm">
                      <th className="pb-3 px-4 font-medium">Order ID</th>
                      <th className="pb-3 px-4 font-medium">User</th>
                      <th className="pb-3 px-4 font-medium">Date</th>
                      <th className="pb-3 px-4 font-medium">Amount</th>
                      <th className="pb-3 px-4 font-medium">Status</th>
                      <th className="pb-3 px-4 font-medium">Update Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders?.map(order => (
                      <tr key={order._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 px-4 font-mono text-sm text-slate-300">#{order._id.substring(18)}</td>
                        <td className="py-4 px-4 text-white text-sm">{order.user?.name || 'Unknown'}</td>
                        <td className="py-4 px-4 text-slate-400 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td className="py-4 px-4 text-white font-medium">${order.totalAmount.toFixed(2)}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            order.status === 'Delivered' ? 'bg-success/20 text-success' : 
                            order.status === 'Processing' ? 'bg-amber-500/20 text-amber-500' : 
                            order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-500' : 'bg-error/20 text-error'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <select 
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                            className="bg-surface border border-white/10 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-primary"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex min-h-[90vh]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default Admin;
