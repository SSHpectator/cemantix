import React, { useState } from "react"; 
import { AnimatedEmoji } from "@/components/emojiAnimation";
import { Text, View, StyleSheet, Pressable, Modal } from "react-native";
import { useRouter } from "expo-router";

const PADDING = 16;
const GAP = 10;

// Dati per i modali
const INFO_CARDS = [
  { id: 1, emoji: "✍️", title: "Write your guess", detail: "Write any word you think. Our system will calculate how near your word is, semantically, from the secret one." },
  { id: 2, emoji: "⌯⌲", title: "Submit your guess", detail: "Press send to send your guess. Higher the number, the better!" },
  { id: 3, emoji: "👁️‍🗨️", title: "Check the score", detail: "See your scoreboard to restrict the field of possible words." },
];

export default function Index() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedInfo, setSelectedInfo] = useState(null);

  // Funzione per aprire il modale
  const openModal = (info_item: any) => {
    setSelectedInfo(info_item);
    setModalVisible(true);
  };

  return (
    <View style={style.container}>
      <Text style={{
        textAlign: 'center',
        marginBottom: 10,
        fontWeight: 'bold',
        fontSize: 24,
      }}>Cemantix</Text>
      <View style={style.grid}>
        
        {INFO_CARDS.map((item) => (
          <Pressable 
            key={item.id}
            style={({ pressed }) => [style.item, pressed && { opacity: 0.8, transform: [{scale: 0.98}] }]}
            onPress={() => openModal(item)}
          >
            <AnimatedEmoji emoji={item.emoji} duration={5000}/>
            <Text style={style.text}>{item.id}) {item.title}</Text>
          </Pressable>
        ))}

        <Pressable 
          style={({ pressed }) => [style.button, pressed && style.buttonPressed]} 
          onPress={() => router.push("/cementix")}
        >
          <Text style={style.buttonText}>Play</Text>
        </Pressable>
      </View>

      {/* COMPONENTE MODALE */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={style.modalOverlay}>
          <View style={style.modalContent}>
            <Text style={style.modalEmoji}>{selectedInfo?.emoji}</Text>
            <Text style={style.modalTitle}>{selectedInfo?.title}</Text>
            <Text style={style.modalDescription}>{selectedInfo?.detail}</Text>
            
            <Pressable 
              style={style.closeButton} 
              onPress={() => setModalVisible(false)}
            >
              <Text style={style.closeButtonText}>Understood</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: PADDING,
    paddingTop: 50,
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
  },
  grid: {
    gap: GAP,
    width: '100%',
  },
  item: {
    width: '100%',
    height: 180, 
    backgroundColor: 'royalblue',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  text: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  button: { backgroundColor: '#f5cb5c', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 20, textTransform: 'uppercase' },
  buttonPressed: { backgroundColor: '#a58429ff' },

  /* STILI MODALE */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)', 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    elevation: 10,
  },
  modalEmoji: { fontSize: 50, marginBottom: 10 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  modalDescription: { fontSize: 16, textAlign: 'center', color: '#444', lineHeight: 22, marginBottom: 20 },
  closeButton: { backgroundColor: '#f5cb5c', paddingHorizontal: 30, paddingVertical: 12, borderRadius: 10 },
  closeButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});
