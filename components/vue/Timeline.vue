<template>
  <div class="timeline">
    <div v-for="(event, i) in events" :key="i" class="event">
      <div class="marker"></div>
      <div class="content">
        <span class="date">{{ event.date }}</span>
        <h4 class="title">{{ event.title }}</h4>
        <p class="desc">{{ event.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  events: Array
});
</script>

<style scoped>
.timeline {
  position: relative;
  padding-left: var(--space-xl);
}
.timeline::before {
  content: '';
  position: absolute;
  left: 8px;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--color-rule-2);
}
.event {
  position: relative;
  margin-bottom: var(--space-xl);
}
.marker {
  position: absolute;
  left: -29px;
  top: 4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-paper);
  border: 2px solid var(--color-accent);
}
.date {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-accent-2);
}
.title {
  font-family: var(--font-display);
  margin: var(--space-xs) 0;
}
.desc {
  font-family: var(--font-body);
  color: var(--color-neutral);
}
</style>