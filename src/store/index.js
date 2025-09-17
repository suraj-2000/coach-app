import { createStore } from 'vuex';
import requestsModule from './modules/requests/index.js';
import coachesModule from './modules/coaches/index.js';

const store = createStore({
  modules: {
    requests: requestsModule, // ✅ This must match the module name in dispatch
    coaches: coachesModule
  }
});

export default store;
