<template>
     <form @submit.prevent="submitContact">
        <div class="form-control" :class="{invalid: !email.isValid}">
            <label for="email">Your E-Mail</label>
            <input type="email" id="email" v-model="email.val"  @blur="clearValidation('email')"/>
            <p v-if="!email.isValid" class="error-text">Enter a valid email.</p>
        </div>
        <div class="form-control" :class="{invalid: !message.isValid}">
            <label for="message">Message</label> 
            <textarea rows="5" id="message" v-model="message.val" @blur="clearValidation('message')"></textarea>
            <p v-if="!message.isValid" class="error-text">This field can't be empty.</p>
        </div>
        <div class="actions">
            <base-button>Send Message</base-button>
        </div>
     </form>
</template>


<script>
export default {
    data() {
        return {
            email:{
                val: '',
                isValid: true
            },
            message:{
                val: '',
                isValid: true
            },
            isContactValid: true
        };
    },
    methods: {
        clearValidation(input) {
            this[input].isValid = true;
        },
        validateForm() {
            this.isContactValid = true;
            if(this.message.val === '') {
                this.message.isValid = false;
                this.isContactValid = false;
            }
            if(this.email.val === '') {
                this.email.isValid = false;
                this.isContactValid = false;
            }
        },
        submitContact() {
            this.validateForm();
            if(!this.isContactValid) {
                return;
            }
            this.$store.dispatch('requests/registerCoach', {
              email:this.email.val,
              message: this.message.val,
              coachId: this.$route.params.id
            });
            this.$router.replace('/coaches');
          },
        }
}

</script>

<style scoped>
form {
  margin: 1rem;
  border: 1px solid #ccc;
  border-radius: 12px;
  padding: 1rem;
}

.form-control {
  margin: 0.5rem 0;
}

label {
  font-weight: bold;
  margin-bottom: 0.5rem;
  display: block;
}

input,
textarea {
  display: block;
  width: 100%;
  font: inherit;
  border: 1px solid #ccc;
  padding: 0.15rem;
}

input:focus,
textarea:focus {
  border-color: #3d008d;
  background-color: #faf6ff;
  outline: none;
}

/* === Error Styling === */
.invalid label {
  color: #e63946;
}

.invalid input,
.invalid textarea {
  border-color: #e63946;
  background-color: #fff0f3;
}

.error-text {
  color: #e63946;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.actions {
  text-align: center;
}
</style>