<template>
    <section>
        <base-card>
        <header>
            <h2>Requests Received!</h2>
        </header>
        <ul v-if="hasRequests" class="request-list">
            <li v-for="request in receivedRequests" :key="request.id" class="request-item">
                <p class="email">{{ request.userEmail }}</p>
                <h3 class="message">{{ request.message }}</h3>
            </li>
        </ul>

        <h3 v-else>You haven't received any requests yet!</h3>
    </base-card>
    </section>
</template>

<script>
export default {
        created() {
          this.loadRequests();
        },
        computed: {
            receivedRequests() {
                const obj = this.$store.getters['requests/receivedRequests'];
                return obj;
            },
            hasRequests() {
                return this.$store.getters['requests/hasRequests'];
            }
        },
        methods: {
          loadRequests() {
            this.$store.dispatch('requests/loadRequests');
          },
        },

    }
</script>

<style scoped>
.request-list {
  list-style: none;
  margin: 2rem auto;
  padding: 0;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.request-item {
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: background-color 0.3s ease;
}

.request-item:hover {
  background-color: #f0f0f0;
}

.email {
  font-size: 0.95rem;
  font-weight: bold;
  color: #1a73e8; /* Google-style blue */
  margin-bottom: 0.5rem;
}

.message {
  font-size: 1.1rem;
  color: #333;
  margin: 0;
}
</style>
