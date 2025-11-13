import React from 'react';
import { Modal, ModalProps, Text, View } from 'react-native';

type Props = ModalProps & {
    onPressConfirm: () => void;
    onPressCancel: () => void;
};

export default function ConfirmationModal({
onPressConfirm,
onPressCancel,
...modalProps
}: Props) {
return (
<Modal transparent onRequestClose={() => {}} {...modalProps}>
<View style={styles.modalContainer}>
<View style={styles.modalInner}>
<Text style={styles.modalText}>Dude, srsly?</Text>
<Text style={styles.modalButton} onPress={onPressConfirm}>
Yep
</Text>
<Text style={styles.modalButton} onPress={onPressCancel}>
Nope
</Text>
</View>
</View>
</Modal>
);
}

const styles = {
    modalContainer: {
        flex: 1,
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalInner: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center' as const,
        minWidth: 250,
    },
    modalText: {
        fontSize: 18,
        marginBottom: 20,
        textAlign: 'center' as const,
    },
    modalButton: {
        fontSize: 16,
        color: '#007AFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginVertical: 5,
    },
};