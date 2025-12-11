import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { connect, defaultConfig, Network, Seed } from '@breeztech/breez-sdk-spark-react-native';
import RNFS from 'react-native-fs';

const mnemonic =
  "abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about";
const apiKey = "<API_KEY>";

export default function App() {
  const [sdkStatus, setSdkStatus] = useState<string>('Initializing SDK...');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeSDK();
  }, []);

  async function initializeSDK() {
    try {
      console.log('Starting SDK initialization...');
      
      const seed = new Seed.Mnemonic({ mnemonic, passphrase: undefined });
      
      const config = defaultConfig(Network.Regtest);
      config.apiKey = apiKey;

      const storageDir = `${RNFS.DocumentDirectoryPath}/breezSdkSpark`;
      console.log('Storage directory:', storageDir);

      const sdk = await connect({
        config,
        seed,
        storageDir,
      });

      const info = await sdk.getInfo({ensureSynced: false});
      console.log('SDK Info:', info);

      console.log('SDK connected successfully!');
      setSdkStatus('✅ SDK Connected Successfully!');
      setIsLoading(false);
    } catch (error) {
      console.error('SDK initialization error:', error);
      setSdkStatus(`❌ Error: ${error instanceof Error ? error.message : String(error)}`);
      setIsLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Breez SDK - Spark</Text>
      <Text style={styles.subtitle}>Expo Example</Text>
      
      {isLoading && <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />}
      
      <Text style={styles.status}>{sdkStatus}</Text>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
  },
  loader: {
    marginVertical: 20,
  },
  status: {
    fontSize: 16,
    textAlign: 'center',
    color: '#444',
    lineHeight: 24,
  },
});
