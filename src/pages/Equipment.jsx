import React, { useState } from 'react';

function Equipment({ addToCart }) {
  const categories = [
    {
      id: 'iphone',
      title: 'iPhone',
      subtitle: 'От iPhone 16 Pro до легендарного iPhone 8',
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop',
      models: [
        { name: 'iPhone 16 Pro Max', price: '$1,199', colors: [{ name: 'Desert Titanium', hex: '#b5a99a' }, { name: 'Natural Titanium', hex: '#9d9890' }, { name: 'White Titanium', hex: '#e3e4e5' }, { name: 'Black Titanium', hex: '#3c3d3e' }] },
        { name: 'iPhone 16 Pro', price: '$1,099', colors: [{ name: 'Desert Titanium', hex: '#b5a99a' }, { name: 'Natural Titanium', hex: '#9d9890' }, { name: 'White Titanium', hex: '#e3e4e5' }, { name: 'Black Titanium', hex: '#3c3d3e' }] },
        { name: 'iPhone 16 Plus', price: '$899', colors: [{ name: 'Ultramarine', hex: '#4169e1' }, { name: 'Teal', hex: '#008080' }, { name: 'Pink', hex: '#ffc0cb' }, { name: 'White', hex: '#ffffff' }, { name: 'Black', hex: '#000000' }] },
        { name: 'iPhone 16', price: '$799', colors: [{ name: 'Ultramarine', hex: '#4169e1' }, { name: 'Teal', hex: '#008080' }, { name: 'Pink', hex: '#ffc0cb' }, { name: 'White', hex: '#ffffff' }, { name: 'Black', hex: '#000000' }] },
        { name: 'iPhone 15 Pro', price: '$999', colors: [{ name: 'Natural Titanium', hex: '#9d9890' }, { name: 'Blue Titanium', hex: '#2b3847' }, { name: 'White Titanium', hex: '#e3e4e5' }, { name: 'Black Titanium', hex: '#3c3d3e' }] },
        { name: 'iPhone 15', price: '$799', colors: [{ name: 'Black', hex: '#000000' }, { name: 'Blue', hex: '#add8e6' }, { name: 'Green', hex: '#90ee90' }, { name: 'Yellow', hex: '#ffffe0' }, { name: 'Pink', hex: '#ffc0cb' }] },
        { name: 'iPhone 14', price: '$699', colors: [{ name: 'Midnight', hex: '#191f2c' }, { name: 'Starlight', hex: '#fbf7f2' }, { name: 'Blue', hex: '#add8e6' }, { name: 'Purple', hex: '#d8bfd8' }, { name: 'Red', hex: '#ff0000' }] },
        { name: 'iPhone 13', price: '$599', colors: [{ name: 'Midnight', hex: '#191f2c' }, { name: 'Starlight', hex: '#fbf7f2' }, { name: 'Green', hex: '#2e4f4f' }, { name: 'Pink', hex: '#ffc0cb' }, { name: 'Blue', hex: '#4682b4' }, { name: 'Red', hex: '#ff0000' }] },
        { name: 'iPhone 12', price: '$499', colors: [{ name: 'Black', hex: '#000000' }, { name: 'White', hex: '#ffffff' }, { name: 'Blue', hex: '#0000ff' }, { name: 'Green', hex: '#008000' }, { name: 'Purple', hex: '#800080' }, { name: 'Red', hex: '#ff0000' }] },
        { name: 'iPhone 11', price: '$399', colors: [{ name: 'Black', hex: '#000000' }, { name: 'Green', hex: '#98fb98' }, { name: 'Yellow', hex: '#ffff00' }, { name: 'Purple', hex: '#dda0dd' }, { name: 'Red', hex: '#ff0000' }, { name: 'White', hex: '#ffffff' }] },
        { name: 'iPhone SE', price: '$429', colors: [{ name: 'Midnight', hex: '#191f2c' }, { name: 'Starlight', hex: '#fbf7f2' }, { name: 'Red', hex: '#ff0000' }] },
        { name: 'iPhone 8', price: '$199', colors: [{ name: 'Space Gray', hex: '#4b4b4b' }, { name: 'Silver', hex: '#e0e0e0' }, { name: 'Gold', hex: '#d4af37' }] }
      ]
    },
    {
      id: 'computers',
      title: 'Компьютеры (Mac)',
      subtitle: 'MacBook Pro, MacBook Air, iMac и Mac mini',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop',
      models: [
        { name: 'MacBook Pro 16" (M3 Max)', price: '$3,499', colors: [{ name: 'Space Black', hex: '#2e2f34' }, { name: 'Silver', hex: '#e3e4e5' }] },
        { name: 'MacBook Pro 14" (M3 Pro)', price: '$1,999', colors: [{ name: 'Space Black', hex: '#2e2f34' }, { name: 'Silver', hex: '#e3e4e5' }] },
        { name: 'MacBook Air 15" (M3)', price: '$1,299', colors: [{ name: 'Midnight', hex: '#282d35' }, { name: 'Starlight', hex: '#e4dec9' }, { name: 'Space Gray', hex: '#7d7e82' }, { name: 'Silver', hex: '#e3e4e5' }] },
        { name: 'MacBook Air 13" (M3)', price: '$1,099', colors: [{ name: 'Midnight', hex: '#282d35' }, { name: 'Starlight', hex: '#e4dec9' }, { name: 'Space Gray', hex: '#7d7e82' }, { name: 'Silver', hex: '#e3e4e5' }] },
        { name: 'iMac 24" (M3)', price: '$1,299', colors: [{ name: 'Green', hex: '#a3c1ad' }, { name: 'Blue', hex: '#a2cadf' }, { name: 'Pink', hex: '#f3c1c6' }, { name: 'Silver', hex: '#e3e4e5' }] },
        { name: 'Mac mini (M2)', price: '$599', colors: [{ name: 'Silver', hex: '#e3e4e5' }] }
      ]
    },
    {
      id: 'watch',
      title: 'Apple Watch',
      subtitle: 'Умные часы для спорта и здоровья',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
      models: [
        { name: 'Apple Watch Ultra 2', price: '$799', colors: [{ name: 'Natural Titanium', hex: '#9d9890' }, { name: 'Black Titanium', hex: '#3c3d3e' }] },
        { name: 'Apple Watch Series 10', price: '$399', colors: [{ name: 'Jet Black', hex: '#0a0a0a' }, { name: 'Rose Gold', hex: '#b76e79' }, { name: 'Silver', hex: '#e3e4e5' }] },
        { name: 'Apple Watch SE', price: '$249', colors: [{ name: 'Midnight', hex: '#282d35' }, { name: 'Starlight', hex: '#e4dec9' }, { name: 'Silver', hex: '#e3e4e5' }] }
      ]
    },
    {
      id: 'ipad',
      title: 'iPad',
      subtitle: 'Планшеты Pro, Air и Mini',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600&auto=format&fit=crop',
      models: [
        { name: 'iPad Pro 13" (M4)', price: '$1,299', colors: [{ name: 'Space Black', hex: '#2e2f34' }, { name: 'Silver', hex: '#e3e4e5' }] },
        { name: 'iPad Air 13" (M2)', price: '$799', colors: [{ name: 'Space Gray', hex: '#7d7e82' }, { name: 'Starlight', hex: '#e4dec9' }, { name: 'Purple', hex: '#d8bfd8' }, { name: 'Blue', hex: '#4682b4' }] },
        { name: 'iPad 10.9"', price: '$349', colors: [{ name: 'Silver', hex: '#e3e4e5' }, { name: 'Blue', hex: '#4682b4' }, { name: 'Yellow', hex: '#ffff00' }, { name: 'Pink', hex: '#ffc0cb' }] }
      ]
    },
    {
      id: 'airpods',
      title: 'AirPods & Audio',
      subtitle: 'Беспроводные наушники',
      image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=600&auto=format&fit=crop',
      models: [
        { name: 'AirPods Max', price: '$549', colors: [{ name: 'Space Gray', hex: '#4b4b4b' }, { name: 'Starlight', hex: '#e4dec9' }, { name: 'Blue', hex: '#4682b4' }] },
        { name: 'AirPods Pro 2', price: '$249', colors: [{ name: 'White', hex: '#ffffff' }] },
        { name: 'AirPods 4', price: '$129', colors: [{ name: 'White', hex: '#ffffff' }] }
      ]
    },
    {
      id: 'accessories',
      title: 'Аксессуары',
      subtitle: 'Чехлы, зарядки, кабели и ремешки',
      image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=600&auto=format&fit=crop',
      models: [
        { name: 'MagSafe Charger (Зарядка)', price: '$39', colors: [{ name: 'White', hex: '#ffffff' }] },
        { name: 'USB-C Power Adapter 20W', price: '$19', colors: [{ name: 'White', hex: '#ffffff' }] },
        { name: 'Чехол FineWoven с MagSafe для iPhone', price: '$59', colors: [{ name: 'Black', hex: '#000000' }, { name: 'Mulberry', hex: '#58111a' }, { name: 'Pacific Blue', hex: '#1c3041' }] },
        { name: 'Силиконовый чехол с MagSafe', price: '$49', colors: [{ name: 'Stone Gray', hex: '#8a8880' }, { name: 'Denim', hex: '#3b536b' }, { name: 'Light Pink', hex: '#ffd1dc' }] },
        { name: 'Кожаный кошелек MagSafe Wallet', price: '$59', colors: [{ name: 'Umber', hex: '#634b35' }, { name: 'Forest Green', hex: '#2b3d2f' }] }
      ]
    }
  ];

  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Функция медленной плавной прокрутки
  const slowScrollToCatalog = () => {
    const catalogElement = document.getElementById('catalog-section');
    if (!catalogElement) return;

    const targetPosition = catalogElement.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 900;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return (c / 2) * t * t + b;
      t--;
      return (-c / 2) * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  };

  // Фильтрация категорий по поисковому запросу
  const filteredCategories = categories.filter((cat) => {
    const matchesCategoryTitle = cat.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesModels = cat.models.some((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategoryTitle || matchesModels;
  });

  const handleOpenCategory = (cat) => {
    setActiveCategory(cat);
  };

  const handleCloseCategory = () => {
    setActiveCategory(null);
    setSelectedModel(null);
    setSelectedColor(null);
  };

  const handleSelectModelForBuy = (model) => {
    setSelectedModel(model);
    setSelectedColor(model.colors[0]);
  };

  const handleAddToCartConfirm = () => {
    if (selectedModel && activeCategory && selectedColor) {
      const itemToAdd = {
        id: `${activeCategory.id}-${selectedModel.name}-${selectedColor.name}`,
        title: `${selectedModel.name} (${selectedColor.name})`,
        price: selectedModel.price,
        image: activeCategory.image
      };
      addToCart(itemToAdd);
      alert(`Товар "${selectedModel.name} (${selectedColor.name})" добавлен в корзину!`);
      setSelectedModel(null);
      setSelectedColor(null);
      handleCloseCategory();
    }
  };

  return (
    <div className="page">
      {/* Главный экран (Hero) */}
      <section className="hero">
        <div>
          <p className="hero-small">Официальный каталог</p>
          <h1>Apple Store</h1>
          <p className="hero-text">Выберите категорию техники или аксессуаров, чтобы посмотреть все доступные модели.</p>
          
          <button 
            onClick={slowScrollToCatalog}
            style={{
              marginTop: '20px',
              padding: '12px 24px',
              backgroundColor: '#0071e3',
              color: '#fff',
              border: 'none',
              borderRadius: '20px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '15px',
              transition: '0.2s'
            }}
          >
            Смотреть каталог ↓
          </button>
        </div>
      </section>

      {/* Секция каталога */}
      <section id="catalog-section" className="products-section">
        <h2>Категории продукции</h2>
        <p className="section-description">Нажмите на нужную категорию или воспользуйтесь поиском</p>

        {/* Яркая поисковая строка */}
        <div style={{ maxWidth: '600px', margin: '0 auto 35px auto', background: '#f5f5f7', padding: '15px', borderRadius: '15px', border: '2px solid #0071e3' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#1d1d1f', fontSize: '14px' }}>
            🔍 Поиск по каталогу:
          </label>
          <input
            type="text"
            placeholder="Введите название (например: iPhone 16, MacBook, AirPods)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 18px',
              borderRadius: '10px',
              border: '1px solid #ccc',
              fontSize: '15px',
              outline: 'none',
              backgroundColor: '#fff',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {filteredCategories.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '40px', fontSize: '16px' }}>Ничего не найдено по вашему запросу</p>
        ) : (
          <div className="products">
            {filteredCategories.map((cat) => (
              <div className="product-card" key={cat.id}>
                <div className="product-image">
                  <img src={cat.image} alt={cat.title} />
                </div>
                <div className="product-info">
                  <h3>{cat.title}</h3>
                  <p style={{ fontSize: '13px', color: '#666', marginBottom: '10px' }}>{cat.subtitle}</p>
                  <button onClick={() => handleOpenCategory(cat)}>
                    Смотреть модели
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {activeCategory && (
        <div className="modal-overlay" onClick={handleCloseCategory}>
          <div className="modal" style={{ maxWidth: '650px', width: '90%', maxHeight: '85vh' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseCategory}>✕</button>
            
            <h2 style={{ marginBottom: '5px' }}>{activeCategory.title} — Все модели</h2>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>Выберите интересующую модель и цвет</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '280px', overflowY: 'auto', paddingRight: '5px' }}>
              {activeCategory.models.map((mod, idx) => (
                <div 
                  key={idx}
                  onClick={() => handleSelectModelForBuy(mod)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    border: selectedModel?.name === mod.name ? '2px solid #0071e3' : '1px solid #e0e0e0',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    background: selectedModel?.name === mod.name ? '#f5f9ff' : '#fff',
                    transition: '0.2s'
                  }}
                >
                  <div>
                    <h4 style={{ margin: 0, fontSize: '15px' }}>{mod.name}</h4>
                    <span style={{ fontSize: '12px', color: '#666' }}>Вариантов цвета: {mod.colors.length}</span>
                  </div>
                  <div style={{ fontWeight: '600', color: '#0071e3', fontSize: '15px' }}>
                    {mod.price}
                  </div>
                </div>
              ))}
            </div>

            {selectedModel && (
              <div style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '12px' }}>
                <p style={{ fontWeight: '500', marginBottom: '6px', fontSize: '14px' }}>
                  Выбрано: <b>{selectedModel.name}</b> ({selectedModel.price})
                </p>
                
                <div style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                  Цвет: <span style={{ color: '#000', fontWeight: '500' }}>{selectedColor?.name}</span>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', alignItems: 'center' }}>
                  {selectedModel.colors.map((colorItem) => (
                    <div
                      key={colorItem.name}
                      onClick={() => setSelectedColor(colorItem)}
                      title={colorItem.name}
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: colorItem.hex,
                        cursor: 'pointer',
                        border: selectedColor?.name === colorItem.name ? '3px solid #0071e3' : '2px solid #ccc',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        transition: '0.2s'
                      }}
                    />
                  ))}
                </div>

                <button 
                  className="modal-buy" 
                  onClick={handleAddToCartConfirm}
                  style={{ width: '100%', padding: '10px', background: '#0071e3', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Добавить в корзину за {selectedModel.price}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Equipment;