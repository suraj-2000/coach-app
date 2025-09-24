<template>
    <section>
        <base-card>
        <h2>{{ fullName }}</h2>
        <h3>${{ rate }}/hour</h3>
    </base-card>
    </section>
     <section>
        <base-card>
        <base-badge v-for="area in areas" :key="area" :type="area" :title="area"></base-badge>
         <p class="description">{{ description }}</p>
    </base-card>
    </section>
    <section>
        <base-card>
        <header>
        <h2>Intrested? Reach out now!</h2>
        <base-button link :to="contactLink" v-if="!isContactPage">Contact</base-button>
        </header>
        <router-view></router-view>
        </base-card>
    </section>
   
</template>

<script>
export default {
    props:['id'],
    data() {
        return {
            selectedCoach: null,

        };
    },
    computed: {
        fullName() {
            return this.selectedCoach.firstName+ ' '+this.selectedCoach.lastName;
        },
        contactLink() {
            return `/coaches/${this.id}/contact`;
        },
        isContactPage() {
           return this.$route.path.endsWith('/contact');
        },
        areas() {
            return this.selectedCoach.areas;
        },
        rate()  {
            return this.selectedCoach.hourlyRate;
        },
        description() {
            return this.selectedCoach.description;
        }

    },
    created() {
        this.selectedCoach=this.$store.getters['coaches/coaches'].find((coach)=>coach.id ===  this.id);
        // if (!this.selectedCoach) {
        //     this.$router.replace('/not-found');
        // }
    }
}
</script>

<style scoped>
.description {
  margin-top: 1rem;
  font-size: 1.125rem;     
  font-weight: 600;
}

</style>