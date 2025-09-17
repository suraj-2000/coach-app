<template>
    <span clas="badge" :class="type">
        {{ text }}

    </span>

</template>

<script>
export default {
    props:['type', 'title'],
    computed: {
        text() {
            return this.title.toUpperCase();
        }
    },
}
</script>

<style scoped>
.badge {
  background-color: #ccc;
  color: #252525;
  border-radius: 30px;
  padding: 0.5rem 1.5rem;
  display: inline-block;
  margin-right: 0.5rem;
}

.frontend,
.backend,
.career {
  color: white;
  display: inline-block;
  padding: 12px 28px;
  border-radius: 30px;
  border: none;
  cursor: default;
  font-size: 16px;
  margin: 2px; /* Reduced the margin for tighter spacing */
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  transition: background 0.2s, box-shadow 0.2s;
}

/* Keep the color classes as before */
.frontend { background-color: #3d008d; }
.backend { background-color: #71008d; }
.career  { background-color: #8d006e; }


</style>