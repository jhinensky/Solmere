import React, { useState } from 'react';
import { Button, View } from 'react-native';
import ConfirmationModal from '../../components/ConfirmationModal'; // adjust path if needed

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Show Modal" onPress={() => setModalVisible(true)} />

      <ConfirmationModal
        visible={modalVisible}
        onPressConfirm={() => {
          setModalVisible(false);
          console.log('Confirmed!');
        }}
        onPressCancel={() => setModalVisible(false)}
      />
    </View>
  );
}