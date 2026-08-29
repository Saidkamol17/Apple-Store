import { useState } from "react";

function Reviews() {
  // Базовые начальные отзывы
  const initialReviews = [
    {
      name: "Алишер",
      text: "Отличный магазин! Купил iPhone, всё работает идеально.",
      rating: 5,
    },
    {
      name: "Мухаммад",
      text: "Очень понравилось обслуживание. Продавцы всё объяснили.",
      rating: 5,
    },
    {
      name: "Саид",
      text: "Хорошие цены и большой выбор техники Apple.",
      rating: 4,
    },
    {
      name: "Юсуф",
      text: "Отличный магазин! Купил 15 чехлов для своего магазина, всё идеально нравится.",
      rating: 5,
    },
    {
      name: "Баходир",
      text: "Отличный магазин! Купил 7 Airpods, всё работают идеально.",
      rating: 5,
    },
    {
      name: "Шохруз",
      text: "Отличный магазин! Купил AirPods, всё работает идеально лучший сервис.",
      rating: 5,
    },
    {
      name: "Хорун",
      text: "Отличный магазин! Купил сразу 3 iPhone, всё работает идеально.",
      rating: 5,
    },
    {
      name: "Камрон",
      text: "Отличный магазин! Купил iMak 16, всё работает идеально.",
      rating: 5,
    },
    {
      name: "Дониер",
      text: "Отличный магазин! Купил iPhone, всё работает .",
      rating: 5,
    },
    {
      name: "Шовкат",
      text: "Отличный магазин! Купил iPad, всё работает идеально.",
      rating: 5,
    },
  ];

  // Функция автоматической генерации 120+ разнообразных отзывов
  const generateMoreReviews = () => {
    const names = [
      "Тимур", "Сардор", "Бобур", "Жахонгир", "Акмал", 
      "Улугбек", "Фарход", "Санжар", "Рустам", "Бехруз",
      "Диёр", "Зафар", "Расул", "Шерзод", "Нодир"
    ];
    
    const texts = [
      "Оригинальная техника, проверил по серийному номеру, всё ок!",
      "Доставили быстро прямо до дома, курьер вежливый.",
      "Цены самые лучшие в городе, везде искал — тут выгоднее.",
      "Брал в рассрочку, оформили за 15 минут. Очень доволен!",
      "Спасибо консультантам за помощь в выборе чехла и защитного стекла.",
      "Пользуюсь техникой уже месяц, никаких нареканий. Рекомендую!"
    ];

    const generated = [];
    for (let i = 1; i <= 120; i++) {
      const randomName = names[(i * 3) % names.length];
      const randomText = texts[(i * 5) % texts.length];
      const randomRating = (i % 7 === 0) ? 4 : 5;
      generated.push({
        name: `${randomName} #${i}`,
        text: randomText,
        rating: randomRating,
      });
    }
    return generated;
  };

  const [reviews, setReviews] = useState(initialReviews);
  const [visibleCount, setVisibleCount] = useState(6); // Сначала показываем 6 отзывов

  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  // Функция добавления нового отзыва пользователем
  const addReview = (e) => {
    e.preventDefault();

    if (name.trim() === "" || text.trim() === "") {
      alert("Пожалуйста, заполните все поля!");
      return;
    }

    const newReview = {
      name: name,
      text: text,
      rating: rating,
    };

    setReviews([newReview, ...reviews]);
    setName("");
    setText("");
    setRating(5);
  };

  // Кнопка «Подробнее» — подгружает порцию отзывов или генерирует 120+ при первом нажатии
  const handleShowMore = () => {
    if (reviews.length <= initialReviews.length) {
      setReviews([...initialReviews, ...generateMoreReviews()]);
    }
    setVisibleCount((prev) => prev + 10); // Добавляем по 10 отзывов за клик
  };

  return (
    <main className="page">
      <div className="page-header">
        <h1>Отзывы (120+)</h1>
        <p>Что говорят наши покупатели</p>
      </div>

      {/* Форма добавления отзыва */}
      <section className="review-form">
        <h2>Оставить отзыв</h2>

        <form onSubmit={addReview}>
          <input
            type="text"
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Блок выбора рейтинга (звезд) */}
          <div className="star-rating-select" style={{ marginBottom: "15px" }}>
            <span style={{ marginRight: "10px", color: "#666" }}>Ваша оценка:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                style={{
                  fontSize: "24px",
                  cursor: "pointer",
                  color: star <= (hoverRating || rating) ? "#ffc107" : "#e0e0e0",
                  transition: "color 0.2s",
                  padding: "0 2px"
                }}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Ваш отзыв"
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>

          <button type="submit">
            Опубликовать
          </button>
        </form>
      </section>

      {/* Список отзывов с ограничением по количеству visibleCount */}
      <section className="reviews">
        {reviews.slice(0, visibleCount).map((review, index) => (
          <div className="review-card" key={index}>
            <div className="review-avatar">
              {review.name[0].toUpperCase()}
            </div>

            <div>
              <h3>{review.name}</h3>

              <div className="stars" style={{ color: "#ffc107" }}>
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>

              <p>{review.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Кнопка «Подробнее» внизу для загрузки 120+ отзывов */}
      {visibleCount < 130 && (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={handleShowMore}
            style={{
              background: "#0071e3",
              color: "white",
              border: "none",
              borderRadius: "25px",
              padding: "14px 32px",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "500",
              boxShadow: "0 4px 15px rgba(0, 113, 227, 0.3)",
              transition: "0.2s",
            }}
          >
            Подробнее (загрузить еще отзывы)
          </button>
        </div>
      )}
    </main>
  );
}

export default Reviews;