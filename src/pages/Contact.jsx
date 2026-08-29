function Contact() {
  return (
    <main className="page">
      <div className="page-header">
        <h1>Связаться с нами</h1>

        <p>
          Мы всегда готовы ответить на ваши вопросы
        </p>
      </div>

      <section className="contact-container">
        <div className="contact-info">
        <h2>Apple Store</h2>

          <div className="contact-item">
            <span>📞</span>

            <div>
              <h3>Телефон</h3>
              <p>+998 77 395 22 35</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉️</span>

            <div>
              <h3>Email</h3>
              <p>info@applestore.uz</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📍</span>

            <div>
              <h3>Адрес</h3>
              <p>Ташкент, Узбекистан</p>
            </div>
          </div>
        </div>

        <form className="contact-form">
          <input
            type="text"
            placeholder="Ваше имя"
          />

          <input
            type="email"
            placeholder="Ваш Email"
          />

          <input
            type="text"
            placeholder="Тема сообщения"
          />

          <textarea
            placeholder="Ваше сообщение"
          ></textarea>

          <button type="submit">
            Отправить сообщение
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contact;