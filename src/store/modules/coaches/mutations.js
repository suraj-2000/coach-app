export default {
    registerCoach(state, coachData) {
      state.coaches.push(coachData);
    },
    setCoaches(state, payload) {
        state.coaches = payload;
    }

};