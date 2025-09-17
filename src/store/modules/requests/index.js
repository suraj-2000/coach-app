import actions from './actions';
import mutations from './mutations';
import getters from './getters';

export default {
  namespaced: true, // ✅ Required
  state() {
    return {
      requests: [],
    };
  },
  mutations,
  getters,
  actions // ✅ THIS must be included!
};