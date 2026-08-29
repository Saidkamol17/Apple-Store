import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Equipment from './pages/Equipment';
import Contact from './pages/Contact';
import News from './pages/News';
import Branches from './pages/Branches';
import Reviews from './pages/Reviews';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Состояния для процесса оформления заказа
  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('online-card');

  // Функция добавления товара в корзину
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Функция удаления товара из корзины
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Функция очистки всей корзины
  const clearCart = () => {
    setCartItems([]);
    setIsCheckoutStep(false);
  };

  // Общее количество товаров в корзине для иконки
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="App">
      <Navbar 
        cartCount={totalCartCount} 
        openCartModal={() => setIsCartOpen(true)} 
      />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Equipment addToCart={addToCart} />} />
          <Route path="/equipment" element={<Equipment addToCart={addToCart} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/news" element={<News />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </main>

      {/* Модальное окно корзины */}
      {isCartOpen && (
        <div className="modal-overlay" onClick={() => { setIsCartOpen(false); setIsCheckoutStep(false); }}>
          <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => { setIsCartOpen(false); setIsCheckoutStep(false); }}>✕</button>
            <h2>{isCheckoutStep ? 'Выберите способ оплаты' : 'Корзина'}</h2>
            
            <div className="cart-modal-body">
              {!isCheckoutStep ? (
                /* Шаг 1: Список товаров в корзине */
                cartItems.length === 0 ? (
                  <p className="empty-cart-text">Ваша корзина пуста</p>
                ) : (
                  <div className="cart-items-list">
                    {cartItems.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div className="cart-item-details">
                          <h4>{item.title || item.name}</h4>
                          <span className="cart-item-price">Количество: {item.quantity}</span>
                        </div>
                        <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                /* Шаг 2: Варианты оплаты */
                <div className="payment-options-section" style={{ margin: '15px 0', textAlign: 'left' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', marginBottom: '10px', cursor: 'pointer' }}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value="online-card" 
                      checked={paymentMethod === 'online-card'} 
                      onChange={(e) => setPaymentMethod(e.target.value)} 
                    />
                    Банковской картой онлайн
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', marginBottom: '10px', cursor: 'pointer' }}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value="offline-card" 
                      checked={paymentMethod === 'offline-card'} 
                      onChange={(e) => setPaymentMethod(e.target.value)} 
                    />
                    Картой при получении заказа
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value="cash" 
                      checked={paymentMethod === 'cash'} 
                      onChange={(e) => setPaymentMethod(e.target.value)} 
                    />
                    Наличными при получении
                  </label>
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                {!isCheckoutStep ? (
                  <>
                    <button className="checkout-btn" onClick={() => setIsCheckoutStep(true)}>
                      Оформить заказ
                    </button>
                    <button 
                      className="clear-btn" 
                      onClick={clearCart}
                      style={{ marginTop: '10px', background: 'transparent', border: 'none', color: '#ff3b30', cursor: 'pointer', width: '100%' }}
                    >
                      Очистить всё
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      className="checkout-btn" 
                      onClick={() => {
                        const selectedPaymentText = 
                          paymentMethod === 'online-card' ? 'Банковская карта онлайн' :
                          paymentMethod === 'offline-card' ? 'Карта при получении' : 'Наличные при получении';
                        
                        alert(`Заказ успешно оформлен! Способ оплаты: ${selectedPaymentText}`);
                        clearCart();
                        setIsCartOpen(false);
                      }}
                    >
                      Подтвердить заказ
                    </button>
                    <button 
                      className="clear-btn" 
                      onClick={() => setIsCheckoutStep(false)}
                      style={{ marginTop: '10px', background: 'transparent', border: 'none', color: '#007aff', cursor: 'pointer', width: '100%' }}
                    >
                      Назад к корзине
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;