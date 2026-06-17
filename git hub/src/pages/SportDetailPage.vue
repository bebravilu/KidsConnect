<template>
  <div class="container">
    <div class="header">
      <div class="logo" @click="$router.push('/')">🏃 KidsConnect</div>
      <button class="back-btn" @click="$router.push('/')">
        ← Назад
      </button>
    </div>

    <div class="hero">
      <span class="hero-tag">⭐ Популярная секция</span>
      <h1>Лёгкая атлетика <span style="font-weight: 400;">в Юбилейном мкр.</span></h1>
      <div class="hero-location">📍 ФОК "Юбилейный" • г. Иркутск</div>
      <span class="hero-badge">🔵 Набор открыт</span>
      
      <div class="hero-info">
        <div class="info-item">
          <span class="info-icon">👥</span>
          <span>10-18 лет</span>
        </div>
        <div class="info-item">
          <span class="info-icon">📍</span>
          <span>г. Иркутск, Юбилейный мкр., стр. 49/1</span>
        </div>
        <div class="info-item">
          <span class="info-icon">🏟️</span>
          <span>ФОК "Юбилейный"</span>
        </div>
      </div>
    </div>

    <div class="tabs">
      <button 
        class="tab" 
        :class="{ active: activeTab === 'groups' }"
        @click="activeTab = 'groups'"
      >
        ГРУППЫ
      </button>
      <button 
        class="tab" 
        :class="{ active: activeTab === 'schedule' }"
        @click="activeTab = 'schedule'"
      >
        РАСПИСАНИЕ ЗАНЯТИЙ
      </button>
    </div>

    <div v-if="activeTab === 'groups'" class="tab-content">
      <div class="program-card">
        <div class="program-header">
          <div>
            <div class="program-title">Этап начальной подготовки</div>
            <div class="trainer">Петрова Елена Александровна</div>
          </div>
          <div class="capacity">
            <span class="capacity-badge">15 из 20 мест</span>
            <span class="duration">📅 12 месяцев</span>
          </div>
        </div>
      </div>

      <div class="description-section">
        <h2>ОПИСАНИЕ</h2>
        <p class="description-text">
          Легкая атлетика — олимпийский вид спорта, объединяющий беговые виды, 
          спортивную ходьбу, технические виды (прыжки и метания), многоборья, 
          пробеги (бег по шоссе), кроссы (бег по пересеченной местности).
        </p>
      </div>

      <div class="content-section">
        <h2>СОДЕРЖАНИЕ ПРОГРАММЫ</h2>
        
        <div class="level">
          <h3>📘 Базовый уровень</h3>
          
          <div class="level-item">
            <span class="level-name">Базовый уровень сложности первый-второй год обучения</span>
            <span class="level-hours">252 часа</span>
          </div>
          <div class="level-grid">
            <div class="level-item"><span>Обязательные предметы области</span><span>15 ч</span></div>
            <div class="level-item"><span>Вариативные предметы области</span><span>10 ч</span></div>
            <div class="level-item"><span>Теория</span><span>5 ч</span></div>
            <div class="level-item"><span>Практика</span><span>16 ч</span></div>
            <div class="level-item"><span>Самостоятельная работа</span><span>2 ч</span></div>
            <div class="level-item"><span>Аттестация</span><span>4 ч</span></div>
          </div>

          <div class="level-item" style="margin-top: 20px;">
            <span class="level-name">Базовый уровень сложности третий-четвертый год обучения</span>
            <span class="level-hours">416 часов</span>
          </div>
          <div class="level-grid">
            <div class="level-item"><span>Обязательные предметы области</span><span>25 ч</span></div>
            <div class="level-item"><span>Вариативные предметы области</span><span>15 ч</span></div>
            <div class="level-item"><span>Теория</span><span>7 ч</span></div>
            <div class="level-item"><span>Практика</span><span>36 ч</span></div>
            <div class="level-item"><span>Самостоятельная работа</span><span>4 ч</span></div>
            <div class="level-item"><span>Аттестация</span><span>4 ч</span></div>
          </div>

          <div class="level-item" style="margin-top: 20px;">
            <span class="level-name">Базовый уровень сложности пятый-шестой год обучения</span>
            <span class="level-hours">420 часов</span>
          </div>
          <div class="level-grid">
            <div class="level-item"><span>Обязательные предметы области</span><span>27 ч</span></div>
            <div class="level-item"><span>Вариативные предметы области</span><span>15 ч</span></div>
            <div class="level-item"><span>Теория</span><span>8 ч</span></div>
            <div class="level-item"><span>Практика</span><span>36 ч</span></div>
            <div class="level-item"><span>Самостоятельная работа</span><span>6 ч</span></div>
            <div class="level-item"><span>Аттестация</span><span>4 ч</span></div>
          </div>
        </div>

        <div class="level">
          <h3>⭐ Углубленный уровень</h3>
          <div class="level-item">
            <span class="level-name">Углубленный уровень сложности первый-второй год обучения</span>
            <span class="level-hours">320 часов</span>
          </div>
          <div class="level-grid">
            <div class="level-item"><span>Обязательные предметы области</span><span>20 ч</span></div>
            <div class="level-item"><span>Вариативные предметы области</span><span>12 ч</span></div>
            <div class="level-item"><span>Теория</span><span>6 ч</span></div>
            <div class="level-item"><span>Практика</span><span>24 ч</span></div>
            <div class="level-item"><span>Самостоятельная работа</span><span>4 ч</span></div>
            <div class="level-item"><span>Аттестация</span><span>4 ч</span></div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'schedule'" class="tab-content">
      <div class="schedule-grid">
        <div class="schedule-card">
          <div class="schedule-day">Понедельник</div>
          <div class="schedule-time">09:00 - 10:30</div>
          <div class="schedule-time">12:00 - 13:30</div>
          <div class="schedule-time">18:00 - 19:30</div>
        </div>
        <div class="schedule-card">
          <div class="schedule-day">Среда</div>
          <div class="schedule-time">09:00 - 10:30</div>
          <div class="schedule-time">12:00 - 13:30</div>
          <div class="schedule-time">18:00 - 19:30</div>
        </div>
        <div class="schedule-card">
          <div class="schedule-day">Пятница</div>
          <div class="schedule-time">09:00 - 10:30</div>
          <div class="schedule-time">12:00 - 13:30</div>
          <div class="schedule-time">18:00 - 19:30</div>
        </div>
        <div class="schedule-card">
          <div class="schedule-day">Суббота</div>
          <div class="schedule-time">10:00 - 11:30</div>
          <div class="schedule-time">14:00 - 15:30</div>
        </div>
      </div>
    </div>

    <div class="footer">
      © 2025 KidsConnect — Спортивные секции для детей. г. Иркутск
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('groups')
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 32px;
  padding: 48px;
  margin-bottom: 48px;
  color: white;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 300px;
  height: 300px;
  background: rgba(255,255,255,0.1);
  border-radius: 50%;
}

.hero-tag {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  padding: 6px 14px;
  border-radius: 40px;
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 20px;
}

.hero h1 {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 12px;
}

.hero-location {
  font-size: 16px;
  opacity: 0.9;
  margin-bottom: 20px;
}

.hero-badge {
  display: inline-block;
  background: #4ade80;
  color: #1a1a2e;
  padding: 6px 14px;
  border-radius: 40px;
  font-size: 13px;
  font-weight: 600;
}

.hero-info {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 32px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.15);
  padding: 10px 18px;
  border-radius: 40px;
  backdrop-filter: blur(4px);
}

.tabs {
  display: flex;
  gap: 12px;
  border-bottom: 2px solid #e2e8f0;
  margin-bottom: 32px;
}

.tab {
  padding: 12px 28px;
  background: none;
  border: none;
  font-size: 16px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  position: relative;
  transition: color 0.2s;
}

.tab.active {
  color: #667eea;
}

.tab.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: #667eea;
}

.program-card {
  background: white;
  border-radius: 28px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.program-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 20px;
}

.program-title {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
}

.trainer {
  color: #475569;
  font-size: 15px;
}

.capacity {
  display: flex;
  align-items: center;
  gap: 12px;
}

.capacity-badge {
  background: #fef3c7;
  color: #d97706;
  padding: 4px 12px;
  border-radius: 40px;
  font-size: 13px;
  font-weight: 600;
}

.duration {
  color: #475569;
  font-size: 14px;
}

.description-section h2,
.content-section h2 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #1e293b;
}

.description-text {
  color: #334155;
  line-height: 1.6;
}

.level {
  margin-bottom: 40px;
}

.level h3 {
  font-size: 20px;
  font-weight: 600;
  color: #667eea;
  margin-bottom: 20px;
}

.level-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.level-item {
  background: #f8fafc;
  padding: 16px 20px;
  border-radius: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.2s;
}

.level-item:hover {
  background: #f1f5f9;
}

.level-name {
  font-weight: 500;
  color: #1e293b;
}

.level-hours {
  color: #667eea;
  font-weight: 600;
}

.schedule-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.schedule-card {
  background: white;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
}

.schedule-day {
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e2e8f0;
}

.schedule-time {
  padding: 8px 0;
  color: #334155;
  display: flex;
  align-items: center;
  gap: 12px;
}

.schedule-time::before {
  content: '⏰';
}

.tab-content {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 32px 24px;
  }
  
  .hero h1 {
    font-size: 28px;
  }
  
  .hero-info {
    flex-direction: column;
    gap: 12px;
  }
  
  .program-card {
    padding: 20px;
  }
  
  .program-header {
    flex-direction: column;
  }
  
  .level-grid {
    grid-template-columns: 1fr;
  }
}
</style>