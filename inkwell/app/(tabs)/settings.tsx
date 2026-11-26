import { useEffect, useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { saveToken, getToken, validate } from '../../src/sources/realdebrid';
import { H1, Body, Btn, Field, screen, pad } from '../../src/components/ui';

export default function Settings() {
  const router = useRouter();
  const [token, setToken] = useState('');
  useEffect(() => { getToken().then(t => t && setToken(t)); }, []);
  const save = async () => {
    await saveToken(token);
    Alert.alert((await validate()) ? 'Real-Debrid connected' : 'Token rejected', (await validate()) ? 'Your token works.' : 'Check the token and try again.');
  };
  return (
    <ScrollView style={screen} contentContainerStyle={pad} keyboardShouldPersistTaps="handled">
      <H1>Settings</H1>
      <Body dim>Integrations</Body>
      <Field label="Real-Debrid API token" value={token} onChangeText={setToken} autoCapitalize="none" secureTextEntry />
      <Btn title="Save and test" onPress={save} />
      <Btn title="Change favourite genres" onPress={() => router.push('/genres')} />
    </ScrollView>
  );
}
