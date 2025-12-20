
export default async function GuessToApi(guess: string) {
    try {
        const response = await fetch('http://192.168.1.31:3000/guess', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({word: guess}),
        });
        
        if (!response.ok) {
            throw new Error('There was an error.');
        }
        
        const data = await response.json();
        console.log("API Response:", data);
        //console.log("STATUS CODE: ",response.text);
        // Controlla se c'è un errore
        if ("e" in data) {
            return {
                error: data.e,
                score: null,
                percentile: null,
            };
        }
        
        return data;
    } catch (error) {
        console.error('API service error: ', error);
        throw error;
    }
};