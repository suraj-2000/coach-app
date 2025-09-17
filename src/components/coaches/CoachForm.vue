<template>
  <form @submit.prevent="submitForm">
    <div class="form-controls" :class="{ invalid: !firstName.isValid }">
      <label for="firstName">First Name</label>
      <div class="input-group">
        <input
          type="text"
          id="firstName"
          v-model.trim="firstName.val"
          @blur="clearValidation('firstName')"
        />
        <p v-if="!firstName.isValid" class="error-message">Firstname must not be empty.</p>
      </div>
    </div>

    <div class="form-controls" :class="{ invalid: !lastName.isValid }">
      <label for="lastName">Last Name</label>
      <div class="input-group">
        <input
          type="text"
          id="lastName"
          v-model.trim="lastName.val"
          @blur="clearValidation('lastName')"
        />
        <p v-if="!lastName.isValid" class="error-message">Lastname must not be empty.</p>
      </div>
    </div>

    <div class="form-controls" :class="{ invalid: !description.isValid }">
      <label for="description">Description</label>
      <div class="input-group">
        <textarea
          id="description"
          rows="5"
          v-model.trim="description.val"
          @blur="clearValidation('description')"
        ></textarea>
        <p v-if="!description.isValid" class="error-message">Description must not be empty.</p>
      </div>
    </div>

    <div class="form-controls" :class="{ invalid: !rate.isValid }">
      <label for="rate">Hourly Rate</label>
      <div class="input-group">
        <input
          type="number"
          id="rate"
          v-model="rate.val"
          @blur="clearValidation('rate')"
        />
        <p v-if="!rate.isValid" class="error-message">Rate must be greater than 0.</p>
      </div>
    </div>

    <div class="form-controls" :class="{ invalid: !areas.isValid }">
      <h3>Area of Expertise</h3>
      <div class="input-group">
        <div>
          <input
            type="checkbox"
            id="frontend"
            value="frontend"
            v-model="areas.val"
            @blur="clearValidation('areas')"
          />
          <label for="frontend">Frontend Development</label>
        </div>
        <div>
          <input
            type="checkbox"
            id="backend"
            value="backend"
            v-model="areas.val"
            @blur="clearValidation('areas')"
          />
          <label for="backend">Backend Development</label>
        </div>
        <div>
          <input
            type="checkbox"
            id="career"
            value="career"
            v-model="areas.val"
            @blur="clearValidation('areas')"
          />
          <label for="career">Career Advisory</label>
        </div>
        <p v-if="!areas.isValid" class="error-message">At least one expertise must be selected.</p>
      </div>
    </div>
    <base-button>Register</base-button>
  </form>
</template>

<script>
export default {
  emits: ['save-data'],
  data() {
    return {
      formIsValid: true,
      firstName: {
        val: '',
        isValid: true,
      },
      lastName: {
        val: '',
        isValid: true,
      },
      description: {
        val: '',
        isValid: true,
      },
      rate: {
        val: null,
        isValid: true,
      },
      areas: {
        val: [],
        isValid: true,
      },
    };
  },
  methods: {
    clearValidation(input) {
      this[input].isValid = true;
    },
    validateFrom() {
      this.formIsValid = true;

      if (this.firstName.val === '') {
        this.firstName.isValid = false;
        this.formIsValid = false;
      }

      if (this.lastName.val === '') {
        this.lastName.isValid = false;
        this.formIsValid = false;
      }

      if (this.description.val === '') {
        this.description.isValid = false;
        this.formIsValid = false;
      }

      if (!this.rate.val || this.rate.val < 0) {
        this.rate.isValid = false;
        this.formIsValid = false;
      }

      if (this.areas.val.length === 0) {
        this.areas.isValid = false;
        this.formIsValid = false;
      }
    },
    submitForm() {
      this.validateFrom();
      if (!this.formIsValid) {
        return;
      }

      const formData = {
        first: this.firstName.val,
        last: this.lastName.val,
        desc: this.description.val,
        rate: this.rate.val,
        areas: this.areas.val,
      };
      this.$emit('save-data', formData);
    },
  },
};
</script>

<style scoped>
.form-controls {
  margin-bottom: 1.5rem; /* Add spacing between form sections */
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
}

.error-message {
  color: #e63946;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

label {
  font-weight: 600;
  color: #333;
  margin-bottom: 0.25rem;
}

input,
textarea {
  display: block;
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font: inherit;
  transition: border-color 0.3s, box-shadow 0.3s;
  background-color: #fff;
}

input:focus,
textarea:focus {
  border-color: #7b3fe4;
  box-shadow: 0 0 0 3px rgba(123, 63, 228, 0.15);
  outline: none;
  background-color: #f9f7fd;
}

input[type='checkbox'] {
  display: inline-block;
  width: auto;
  margin-right: 0.5rem;
  transform: scale(1.2);
  accent-color: #7b3fe4;
}

input[type='checkbox'] + label {
  font-weight: 500;
  display: inline-block;
  margin-left: 0.3rem;
  color: #555;
  cursor: pointer;
}

h3 {
  margin: 1rem 0;
  font-size: 1.25rem;
  color: #222;
}

.invalid label {
  color: #e63946;
}

.invalid input,
.invalid textarea {
  border: 1px solid #e63946;
  background-color: #fff0f3;
}

input,
textarea,
label {
  transition: all 0.3s ease;
}
</style>

