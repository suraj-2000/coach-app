export default {
  async registerCoach(context, payload) {
    const newRequest = {
      coachId: payload.coachId,
      userEmail: payload.email,
      message: payload.message
    };
    const response = fetch('https://final-coach-project-default-rtdb.firebaseio.com/requests.json',{
            method:'POST',
            body: JSON.stringify(newRequest)

        });
        if(!response.ok) {
            if (!response.ok) {
              console.error("❌ Failed to fetch data from the server. Please check your connection or try again later.");
            }
        }
    context.commit('addRequest', newRequest);
  },
  async loadRequests(context) {
        const response = await fetch('https://final-coach-project-default-rtdb.firebaseio.com/requests.json');
        const responseData = await response.json();
        if(!response.ok) {
            if (!response.ok) {
              console.error("❌ Failed to fetch data from the server. Please check your connection or try again later.");
            }
        }
        const requests = [];
        for(const key in responseData) {
            const request = {
                userEmail: responseData[key].userEmail,
                message: responseData[key].message,
            };
            requests.push(request);
        }
        context.commit('setRequests', requests);

    }
};
