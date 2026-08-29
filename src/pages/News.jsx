import React, { useState } from "react";

function News() {
  const [selectedNews, setSelectedNews] = useState(null);

  // Список новостей (включая блог "О нас")
  const newsList = [
    {
      id: 1,
      date: "27.08.2026",
      title: "Новый iPhone уже в Apple Store",
      description: "Новое поколение iPhone теперь доступно для заказа.",
      fullContent:
        "Мы рады объявить о поступлении новейших моделей iPhone! Они оснащены более мощным процессором, улучшенными камерами для съемки при слабом освещении и увеличенным временем работы от аккумулятора. Оформите предзаказ прямо сейчас или посетите один из наших магазинов."
    },
    {
      id: 2,
      date: "20.08.2026",
      title: "Скидки на MacBook",
      description: "Получите специальные цены на MacBook в наших магазинах.",
      fullContent:
        "Только в этом месяце действует специальное предложение на всю линейку MacBook Air и MacBook Pro. Отличный шанс обновить рабочее устройство перед началом учебы и рабочего сезона. Скидки достигают до 15%!"
    },
    {
      id: 3,
      date: "15.08.2026",
      title: "Открытие нового филиала",
      description: "Apple-shop открыл новый филиал в центре Ташкента.",
      fullContent:
        "Мы расширяемся! Новый уютный флагманский магазин ждет вас в самом центре города. Вас ждут интерактивные зоны для тестирования новинок, сертифицированная сервисная зона и квалифицированная консультация наших экспертов."
    },
    {
      id: 4,
      date: "10.08.2026",
      title: "AirPods нового поколения",
      description: "В продаже появились новые беспроводные наушники Apple.",
      fullContent:
        "Обновленные AirPods с улучшенной системой активного шумоподавления и прозрачным режимом. Новая форма обеспечивает более комфортную посадку, а кейс поддерживает быструю беспроводную зарядку."
    },
    {
      id: 5,
      date: "01.08.2026",
      title: "О нас — Apple Store",
      description: "Узнайте больше о нашей компании, миссии и стандартах качества.",
      fullContent:
        "О нас:\n\nМы — официальный реселлер и авторизованный сервисный центр Apple. Наша миссия — предоставлять клиентам оригинальную технику, аксессуары и безупречный сервис.\n\nПочему выбирают нас:\n• 100% Оригинальная продукция с гарантийным обслуживанием.\n• Профессиональная помощь в выборе, настройке и переносе данных.\n• Быстрая доставка и поддержка на всех этапах покупки.\n\nСпасибо, что выбираете Apple Store!"
    }
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Новости</h1>
        <p>Последние новости Apple Store</p>
      </div>

      <div className="news-container">
        {newsList.map((item) => (
          <div className="news-card" key={item.id}>
            <div className="news-date">{item.date}</div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <button onClick={() => setSelectedNews(item)}>
              Подробнее →
            </button>
          </div>
        ))}
      </div>

      {/* Модальное окно с подробностями */}
      {selectedNews && (
        <div className="modal-overlay" onClick={() => setSelectedNews(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedNews(null)}>
              ✕
            </button>
            <div className="news-date" style={{ marginTop: "10px" }}>
              {selectedNews.date}
            </div>
            <h2 style={{ marginBottom: "15px", fontSize: "22px" }}>{selectedNews.title}</h2>
            <p style={{ textAlign: "left", whiteSpace: "pre-line", color: "#555", lineHeight: "1.6" }}>
              {selectedNews.fullContent}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default News;