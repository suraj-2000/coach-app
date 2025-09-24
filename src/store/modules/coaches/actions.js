export default {
    async registerCoach(context, data) {
        const coachData = {
            id: Date.now().toString(),
            firstName: data.first,
            lastName: data.last,
            description: data.desc,
            hourlyRate: data.rate,
            areas: data.areas
        };
        const response = fetch('https://final-coach-project-default-rtdb.firebaseio.com/coaches.json', {
            method: 'POST',
            body: JSON.stringify(coachData)

        });
        if (!response.ok) {
            console.error("❌ Failed to fetch data from the server. Please check your connection or try again later.");
        }

        // You can add validation or async logic here if needed
        context.commit('registerCoach', coachData);
    },
    async loadCoaches(context) {
        const response = await fetch('https://final-coach-project-default-rtdb.firebaseio.com/coaches.json');
        const responseData = await response.json();
        if (!response.ok) {
            if (!response.ok) {
                console.error("❌ Failed to fetch data from the server. Please check your connection or try again later.");
            }
        }
        const coaches = [];
        for (const key in responseData) {
            const coach = {
                id: responseData[key].id,
                firstName: responseData[key].firstName,
                lastName: responseData[key].lastName,
                description: responseData[key].description,
                hourlyRate: responseData[key].hourlyRate,
                areas: responseData[key].areas
            };
            coaches.push(coach);
        }
        context.commit('setCoaches', coaches);

    }

}