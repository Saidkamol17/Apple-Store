import React from "react";

function Branches() {
  // Филиалы в Узбекистане
  const localBranches = [
    {
      id: 1,
      city: "Ташкент",
      address: "📍 ул. Амира Темура, 108",
      phone: "📞 +998 90 111 22 33",
      image: "https://extraguide.ru/images/sp/8cfedfd4f8e53a9fbdca30ada1a081ac086b385f.jpg",
      mapUrl: "https://maps.google.com"
    },
    {
      id: 2,
      city: "Самарканд",
      address: "📍 ул. Регистан, 15",
      phone: "📞 +998 90 222 33 44",
      image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=800&auto=format&fit=crop",
      mapUrl: "https://maps.google.com"
    },
    {
      id: 3,
      city: "Бухара",
      address: "📍 ул. Накшбанд, 27",
      phone: "📞 +998 90 333 44 55",
      image: "https://www.shutterstock.com/shutterstock/videos/1090365013/thumb/1.jpg?ip=x480",
      mapUrl: "https://maps.google.com"
    }
  ];

  // 6 Филиалов за пределами Узбекистана
  const internationalBranches = [
    {
      id: 4,
      city: "USA (Нью-Йорк)",
      address: "📍 767 5th Ave, New York, NY 10153 (Fifth Avenue)",
      phone: "📞 +1 212-336-1440",
      image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=800&auto=format&fit=crop",
      mapUrl: "https://maps.google.com"
    },
    {
      id: 5,
      city: "UAE (Дубай)",
      address: "📍 Financial Center Rd, Downtown Dubai (Dubai Mall)",
      phone: "📞 +971 4 388 2388",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
      mapUrl: "https://maps.google.com"
    },
    {
      id: 6,
      city: "UK (Лондон)",
      address: "📍 235 Regent St., London W1B 2EL",
      phone: "📞 +44 20 7153 9000",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop",
      mapUrl: "https://maps.google.com"
    },
    {
      id: 7,
      city: "Франция (Париж)",
      address: "📍 114 Av. des Champs-Élysées, 75008 Paris",
      phone: "📞 +33 1 70 98 03 00",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop",
      mapUrl: "https://maps.google.com"
    },
    {
      id: 8,
      city: "Япония (Токио)",
      address: "📍 6-10-1 Roppongi, Minato City, Tokyo",
      phone: "📞 +81 3 5770 1800",
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop",
      mapUrl: "https://maps.google.com"
    },
    {
      id: 9,
      city: "Германия (Берлин)",
      address: "📍 Kurfürstendamm 26, 10719 Berlin",
      phone: "📞 +49 30 590081000",
      image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?q=80&w=800&auto=format&fit=crop",
      mapUrl: "https://maps.google.com"
    }
  ];

  return (
    <div className="page">
      {/* Филиалы в Узбекистане */}
      <div className="page-header">
        <h1>Главные Филиалы</h1>
        <p>Наши магазины по всему Узбекистану</p>
      </div>

      <div className="branches">
        {localBranches.map((branch) => (
          <div className="branch-card" key={branch.id}>
            <div className="branch-icon">
              <img src={branch.image} alt={branch.city} />
            </div>
            <h2>{branch.city}</h2>
            <p>{branch.address}</p>
            <p>{branch.phone}</p>
            <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer">
              <button>Посмотреть на карте</button>
            </a>
          </div>
        ))}
      </div>

      {/* Зарубежные филиалы (6 штук) */}
      <div className="page-header" style={{ marginTop: "70px", marginBottom: "35px" }}>
        <h2>За пределами Узбекистана</h2>
        <p>Международные флагманские магазины Apple Store</p>
      </div>

      <div className="branches">
        {internationalBranches.map((branch) => (
          <div className="branch-card" key={branch.id}>
            <div className="branch-icon">
              <img src={branch.image} alt={branch.city} />
            </div>
            <h2>{branch.city}</h2>
            <p>{branch.address}</p>
            <p>{branch.phone}</p>
            <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer">
              <button>Посмотреть на карте</button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Branches;