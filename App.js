// Importa as bibliotecas neces
import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, Image, StyleSheet } from 'react-native';

const contacts = [
  { id: '1', name: 'gato 1', message: 'miau miau?', time: '10:30', avatar: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Fotos-de-gatos-graciosas-borracho.jpg' },
  { id: '2', name: 'gato 2', message: 'miaau...', time: '09:15', avatar: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Cat_Sphynx._Kittens._img_11.jpg' },
  { id: '3', name: 'gato 3', message: 'miau.', time: 'Ontem', avatar: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Cat_playing_with_a_lizard.jpg' },
  { id: '4', name: 'gato 4', message: ' miau miau miau ♫ ♪', time: 'Ontem', avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Weird_eyed_cat.jpg' },
  { id: '5', name: 'gato 5', message: 'miau?', time: '25/05', avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Felis_silvestris_catus_%28Berlioz%29.JPG' },
  { id: '6', name: 'gato 6', message: 'miau miau!', time: '24/05', avatar: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Felis_silvestris_catus.004_-_Burela.jpg' },
  { id: '7', name: 'gato 7', message: 'mmiauaau', time: '23/05', avatar: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Our_flat%27s_beautiful_cat.jpg' },
  { id: '8', name: 'gato 8', message: 'miau miau miau ♫♫', time: '22/05', avatar: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Gato_%282%29_REFON.jpg' },
];

export default function App() {
  const [search, setSearch] = useState('');

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    // View que contém todos os elementos do componente
    <View style={styles.container}> {/*principal com estilo container*/ }
      <TextInput
        style={styles.searchInput}
        placeholder="Pesquisar..."
        value={search}
        onChangeText={setSearch}
      />
      <ScrollView> {/* Permite rolar a lista quando há muitos itens*/}
      {/*Map: Transforma cada gato em um componente visual*/}
        {filteredContacts.map(contact => ( 
          <View key={contact.id} style={styles.contactItem}>
            <Image source={{ uri: contact.avatar }} style={styles.avatar} />
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactMessage}>{contact.message}</Text>
            </View>
            <Text style={styles.contactTime}>{contact.time}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
// Define os estilos usando StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff', //cor de fundo
  },
  searchInput: {
    height: 40, // Altura da barra de pesquisa
    borderColor: '#ddd', //Cor da borda
    borderWidth: 1,
    borderRadius: 20, // Bordas arredondadas
    paddingHorizontal: 15, //espaçamento horizontal
    margin: 10,  // Margem externa
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center', // Centraliza os itens horizontalmente
    padding: 10, // Espaçamento interno
    borderBottomWidth: 1, //largura da borda inferior
    borderBottomColor: '#eee', //cor da borda inferior
  },
  avatar: {
    width: 50, //largura da imagem
    height: 50, //altura da imagem
    borderRadius: 25,  // bordas arredondadas
    marginRight: 10, // Margem na direita
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontWeight: 'bold',
    fontSize: 16, //tamanho da fonte
  },
  contactMessage: {
    color: '#888', 
  },
  contactTime: {
    color: '#888',
    fontSize: 12,
  },
});