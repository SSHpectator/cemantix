import { useState } from "react";
import { View, Text, StyleSheet, Dimensions, TextInput, Pressable, ScrollView } from "react-native"
import { useRouter } from "expo-router";
import GuessToApi from "../reverseApi";

const PADDING = 16;
const GAP = 20;
const screenHeight = Dimensions.get('window').height;

export default function Cementix(){
    const router = useRouter();
    const [guess, setGuess] = useState("");
    const [loading, setLoading] = useState(false);
    const [bestScore, setBestScore] = useState(0);
    const [guesses, setGuesses] = useState<{word: string; score: number}[]>([]);

    const handleSubmit = async () => {
        if(guess.trim() == "")
            return

        // Send the guess to the api file
        setLoading(true);
        try{
            const response = await GuessToApi(guess);

            if(response.error){
                console.log("Error: ",response.error);
            }else{
                // Normalizza lo score: moltiplica per 100
                const rawScore = parseFloat(response.s) || 0;
                const score = rawScore * 100;

                // Add the guess to the list
                const newGuess = {
                    word: guess.trim().toLowerCase(),
                    score: score,
                };

                setGuesses(prev => [newGuess, ...prev]);

                // Best Score
                if (score > bestScore){
                    setBestScore(score);
                }
            }
            setGuess(""); // Clean the input box
        }catch(error){
            console.error("Sending error: ",error)
        }finally{
            setLoading(false);
        }
    };
    
    // Tipologie di colori per la progress bar
    const getScoreColor = (score: number) => {
        if (score >= 90) return '#4caf50'; // Verde
        if (score >= 70) return '#8bc34a'; // Verde chiaro
        if (score >= 50) return '#ffc107'; // Giallo
        if (score >= 30) return '#ff9800'; // Arancione
        return '#f44336'; // Rosso
    };

    return(
        <View style={styles.container}>
            <Text style={styles.containerText}>
                Today's word
            </Text>
            <View style={styles.grid}>
                <View style={styles.item}>
                    <TextInput 
                        style={styles.input}
                        placeholder="Your guess..."
                        placeholderTextColor="#ccc"
                        value={guess}
                        onChangeText={setGuess}
                        onSubmitEditing={handleSubmit}
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                </View>
            </View>

            <ScrollView style={styles.guessesList} showsVerticalScrollIndicator={false}>
                {guesses.map((item, index)=>(
                    <View key={index} style={styles.guessItem}>
                        <View style={styles.guessHeader}>
                            <Text style={styles.guessWord}>{item.word}</Text>
                            <Text style={styles.guessScore}>
                                {item.score.toFixed(2)}%
                            </Text>
                        </View>

                        {/* Progress bar */}
                        <View style={styles.progressBarContainer}>
                            <View style={[
                                styles.progressBar,
                                {
                                    width: `${item.score}%`,
                                    backgroundColor: getScoreColor(item.score),
                                },
                            ]}
                            />
                        </View>

                    </View>
                ))}


            </ScrollView>

            <Pressable style={({pressed}) => [
                styles.button,
                pressed && styles.buttonPressed
            ]}
                onPress={()=> router.push("../")}
            >
                <Text style={styles.buttonText}>
                    Go back
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 140,
        backgroundColor: '#fff',
    },

    containerText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 24, 
    },

    grid: {
        justifyContent: 'center',
        width: '100%',
        marginTop: GAP,
    },

    item: {
    width: '100%',
    height: screenHeight/2,
    backgroundColor: '#e8e8e8ff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',

    // Shadow
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.7,
    shadowRadius: 4,
  },

  input: {
    width: '80%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#000',
  },

  button: {
    backgroundColor: '#f5cb5c',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 20,
    elevation: 2,
    width: '100%',
    marginBottom: 20,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 20,
    textTransform: 'uppercase',
  },

  buttonPressed: {
    backgroundColor: '#a58429ff',
    transform: [{scale: 0.98}],
  },

  progressBarContainer: {
    width: '100%',
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 6,
  },

  progressBar: {
    height: '100%',
    borderRadius: 10,
  },

  guessesList: {
        width: '100%',
        marginTop: 20,
        flex: 1,
    },
    guessItem: {
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    guessHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },

    guessWord: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        textTransform: 'capitalize',
    },
    guessScore: {
        fontSize: 16,
        fontWeight: '700',
        color: 'royalblue',
    },
});