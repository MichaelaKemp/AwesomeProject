import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#FFFFFF',
    },

    headingTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#1800F4',
        backgroundColor: '#F2F2F2',
    },

    inputField: {
        borderColor: '#1800F4',
        borderWidth: 1,
        borderRadius: 4,
        padding: 12,
        marginBottom: 12,
        width: '100%',
    },

    buttonContainer: {
        backgroundColor: '#1800F4',
        padding: 16,
        borderRadius: 30,
        alignItems: 'center',
        width: '100%',
    },

    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        margin: 12,
    },
})