<template>
  <article class="astral-card">
    <img v-if="imageSrc" :src="imageSrc" :alt="heading" class="card-img" />
    <div class="card-content">
      <h3 class="card-heading">{{ heading }}</h3>
      <p class="card-body">{{ body }}</p>
      <a v-if="linkUrl" :href="linkUrl" class="card-link">{{ linkText }}</a>
    </div>
  </article>
</template>

<script setup>
defineProps({
  imageSrc: String,
  heading: String,
  body: String,
  linkText: String,
  linkUrl: String
});
</script>

<style scoped>
.astral-card {
  background-color: var(--color-paper-2);
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--color-rule);
}
.card-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.card-content {
  padding: var(--space-lg);
}
.card-heading {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  margin: 0 0 var(--space-sm) 0;
}
.card-body {
  font-family: var(--font-body);
  color: var(--color-neutral);
  line-height: 1.65;
  font-size: var(--text-base);
}
.card-link {
  display: inline-block;
  margin-top: var(--space-md);
  color: var(--color-accent);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}
</style>