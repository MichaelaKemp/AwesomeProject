import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { TextInput, TouchableOpacity } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../GlobalStyleSheet';

const navigation = useNavigation();

const LoginScreen = ({route}) => {

    const [email, setEmail] = React.useState(route.params || '');
    const [password, setPassword] = React.useState<string>('');

  return (
    <SafeAreaView>
        <View>
            <Text style={globalStyles.headingTitle}>Sign In</Text>

            <TextInput placeholder="Email"
                value={email}
                keyboardType="email-address"
                onChange={(e) => setEmail(e.nativeEvent.text)}
            />

                <TextInput placeholder="Password"
                value={password}
                secureTextEntry
                onChange={(e) => setPassword(e.nativeEvent.text)}
            />

            <TouchableOpacity style={globalStyles.buttonContainer} 
                onLongPress={() => {console.log('Sign Up long pressed');}}
                onPress={() => {console.log('Login pressed');}}>
                <Text style={globalStyles.buttonText}>Login</Text>
            </TouchableOpacity>

            <ActivityIndicator 
                animating={true}
                size="large"
                color="#1800F4"
            />
        </View>
    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    inputField: {
        borderColor: '#1800F4',
        borderWidth: 1,
        borderRadius: 4,
        padding: 12,
        marginBottom: 12,
    },
})