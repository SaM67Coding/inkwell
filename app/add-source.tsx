import { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { classify, downloadAndImport } from '../src/sources/downloader';
import { resolve, getToken } from '../src/sources/realdebrid';
import { H1, Body, Btn, Field, screen, pad } from '../src/components/ui';

export default function AddSource() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('');
  const kind = input ? classify(input) : null;
  const hint = { magnet: 'Magnet link: resolved through Real-Debrid.', direct: 'Direct file: downloaded as is.',
    url: 'Hoster link: resolved through Real-Debrid. A normal webpage will not work.', invalid: 'Paste a magnet or http(s) link.' };

  const go = async () => {
    try {
      let files: { filename: string; url: string }[];
      if (kind === 'direct') files = [{ filename: decodeURIComponent(input.split('?')[0].split('/').pop() || 'file'), url: input.trim() }];
      else {
        if (!(await getToken())) throw new Error('Add your Real-Debrid token in Settings first.');
        setStatus('Resolving…');
        files = await resolve(input.trim(), p => setStatus(`Debrid caching ${Math.round(p * 100)}%`));
      }
      for (const f of files) await downloadAndImport(f, p => setStatus(`Downloading ${f.filename} ${Math.round(p * 100)}%`));
      setStatus(''); Alert.alert('Done', `${files.length} file(s) added to your library.`); router.back();
    } catch (e: any) { setStatus(''); Alert.alert('Failed', e.message); }
  };
  return (
    <ScrollView style={screen} contentContainerStyle={pad} keyboardShouldPersistTaps="handled">
      <H1>Add from link</H1>
      <Body dim>Only add content you have the right to use.</Body>
      <Field label="Magnet or link" value={input} onChangeText={setInput} autoCapitalize="none" autoCorrect={false} multiline />
      {kind && <Body dim>{hint[kind]}</Body>}
      <Btn title="Download" onPress={go} disabled={!kind || kind === 'invalid' || !!status} />
      {!!status && <Body>{status}</Body>}
    </ScrollView>
  );
}
