<template>
  <div class="container">
    <div class="header">
      <div class="logo" @click="$router.push('/')">🏃 KidsConnect</div>
    </div>

    <h2 class="section-title">🏋️ Силовой спорт</h2>
    <div class="cards-grid">
      <div 
        v-for="sport in strengthSports" 
        :key="sport.id"
        class="sport-card"
        @click="$router.push(`/sport/${sport.id}`)"
      >
        <div class="sport-title">{{ sport.title }}</div>
        <div class="sport-hashtag">{{ sport.hashtag }}</div>
        <div class="sport-info">
          <div class="info-row"><span class="info-icon">👥</span>{{ sport.age }}</div>
          <div class="info-row"><span class="info-icon">📍</span>{{ sport.address }}</div>
          <div class="info-row"><span class="info-icon">🏟️</span>{{ sport.venue }}</div>
        </div>
        <div class="schedule-times">
          <span v-for="(time, idx) in sport.times" :key="idx" class="time-badge">{{ time }}</span>
        </div>
      </div>
    </div>

    <h2 class="section-title">🥋 Единоборства</h2>
    <div class="cards-grid">
      <div 
        v-for="sport in martialArts" 
        :key="sport.id"
        class="sport-card"
        @click="$router.push(`/sport/${sport.id}`)"
      >
        <div class="sport-title">{{ sport.title }}</div>
        <div class="sport-hashtag">{{ sport.hashtag }}</div>
        <div class="sport-info">
          <div class="info-row"><span class="info-icon">👥</span>{{ sport.age }}</div>
          <div class="info-row"><span class="info-icon">📍</span>{{ sport.address }}</div>
          <div class="info-row"><span class="info-icon">🏟️</span>{{ sport.venue }}</div>
        </div>
        <div class="schedule-times">
          <span v-for="(time, idx) in sport.times" :key="idx" class="time-badge">{{ time }}</span>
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

const strengthSports = ref([
  {
    id: 'weightlifting-1',
    title: 'Тяжелая атлетика (в Юбилейном мкр.)',
    hashtag: '#Тяжелая атлетика',
    age: '10-18 лет',
    address: 'г. Иркутск, Юбилейный мкр., стр. 49/1',
    venue: 'ФОК "Юбилейный"',
    times: ['Пн 09:00-10:30', 'Пн 12:00-13:30', 'Пн 18:00-19:30', 'Ср 09:00-10:30', 'Ср 12:00-13:30', 'Ср 18:00-19:30', 'Пт 09:00-10:30', 'Пт 12:00-13:30', 'Пт 18:00-19:30']
  },
  {
    id: 'weightlifting-2',
    title: 'Тяжелая атлетика (на ул. Боткина)',
    hashtag: '#Тяжелая атлетика',
    age: '10-18 лет',
    address: 'г. Иркутск, ул. Боткина, стр. 15',
    venue: 'СШ "Боткина"',
    times: ['Пн 09:00-10:30', 'Пн 12:00-13:30', 'Ср 09:00-10:30', 'Ср 12:00-13:30', 'Пт 09:00-10:30', 'Пт 12:00-13:30']
  },
  {
    id: 'weightlifting-3',
    title: 'Тяжелая атлетика (на ул. Норильской)',
    hashtag: '#Тяжелая атлетика',
    age: '10-18 лет',
    address: 'г. Иркутск, ул. Норильская, стр. 22',
    venue: 'Спорткомплекс "Норильский"',
    times: ['Пн 09:00-10:30', 'Пн 12:00-13:30', 'Пн 18:00-19:30', 'Ср 09:00-10:30', 'Ср 12:00-13:30', 'Ср 18:00-19:30', 'Пт 09:00-10:30', 'Пт 12:00-13:30', 'Пт 18:00-19:30']
  },
  {
    id: 'powerlifting',
    title: 'Пауэрлифтинг',
    hashtag: '#Пауэрлифтинг',
    age: '10-18 лет',
    address: 'г. Иркутск, Юбилейный мкр., стр. 49/1',
    venue: 'ФОК "Юбилейный"',
    times: ['Пн 09:00-10:30', 'Пн 12:00-13:30', 'Пн 18:00-19:30', 'Ср 09:00-10:30', 'Ср 12:00-13:30', 'Ср 18:00-19:30', 'Пт 09:00-10:30', 'Пт 12:00-13:30', 'Пт 18:00-19:30']
  }
])

const martialArts = ref([
  {
    id: 'judo-1',
    title: 'Дзюдо',
    hashtag: '#Дзюдо',
    age: '6-18 лет',
    address: 'г. Иркутск, ул. Трудовая, д. 115А',
    venue: 'СК "Вымпел"',
    times: ['Пн 09:00-10:30', 'Пн 12:00-13:30', 'Пн 18:00-19:30', 'Ср 09:00-10:30', 'Ср 12:00-13:30', 'Ср 18:00-19:30', 'Пт 09:00-10:30', 'Пт 12:00-13:30', 'Пт 18:00-19:30']
  },
  {
    id: 'wrestling',
    title: 'Вольная борьба (на ул. Норильская)',
    hashtag: '#Борьба',
    age: '6-18 лет',
    address: 'г. Иркутск, ул. Норильская, стр. 22',
    venue: 'Спорткомплекс "Норильский"',
    times: ['Пн 09:00-10:30', 'Пн 12:00-13:30', 'Пн 18:00-19:30', 'Ср 09:00-10:30', 'Ср 12:00-13:30', 'Ср 18:00-19:30', 'Пт 09:00-10:30', 'Пт 12:00-13:30', 'Пт 18:00-19:30']
  },
  {
    id: 'judo-2',
    title: 'Дзюдо (в Юбилейном мкр.)',
    hashtag: '#Дзюдо',
    age: '6-18 лет',
    address: 'г. Иркутск, Юбилейный мкр., стр. 49/1',
    venue: 'ФОК "Юбилейный"',
    times: ['Вт 10:00-11:30', 'Чт 10:00-11:30', 'Сб 11:00-12:30']
  },
  {
    id: 'sambo',
    title: 'Самбо',
    hashtag: '#Самбо',
    age: '7-16 лет',
    address: 'г. Иркутск, ул. Ленина, д. 45',
    venue: 'СШ "Лидер"',
    times: ['Пн 16:00-17:30', 'Ср 16:00-17:30', 'Пт 16:00-17:30']
  },
  {
    id: 'boxing',
    title: 'Бокс',
    hashtag: '#Бокс',
    age: '10-17 лет',
    address: 'г. Иркутск, ул. Байкальская, д. 78',
    venue: 'БК "Ринг"',
    times: ['Вт 17:00-18:30', 'Чт 17:00-18:30', 'Сб 10:00-11:30']
  },
  {
    id: 'taekwondo',
    title: 'Тхэквондо',
    hashtag: '#Тхэквондо',
    age: '5-15 лет',
    address: 'г. Иркутск, ул. Карла Маркса, д. 23',
    venue: 'Центр единоборств',
    times: ['Пн 15:00-16:30', 'Ср 15:00-16:30', 'Пт 15:00-16:30']
  }
])
</script>