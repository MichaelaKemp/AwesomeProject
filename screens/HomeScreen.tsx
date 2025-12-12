import { globalStyles } from '@/GlobalStyleSheet';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

const navigation = useNavigation();

const HomeScreen = () => {
const Names = ['John', 'Doe', 'Jane', 'Smith', 'Michaela', 'Johnson', 'Emily', 'Davis', 'Michael', 'Brown'];
  return (
    <SafeAreaView>
        <ScrollView style={{ padding: 20 }}>
            {Names.map((name, index) => (
                <Pressable key={index} 
                style={globalStyles.card}
                onPress={() => navigation.navigate("Login", name)}>
                    <Text>{name}</Text>
                </Pressable>
            ))}
        </ScrollView>

        <ActivityIndicator>
            animating={true}
            size="large"
            color="#1800F4"
        </ActivityIndicator>
     </SafeAreaView>
  )
}

export default HomeScreen