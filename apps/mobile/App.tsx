import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { FoundationScreen } from './src/components/foundation-screen'
import { foundationContent } from './src/constants/content'

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <FoundationScreen content={foundationContent}
        apiUrl={process.env.EXPO_PUBLIC_API_URL ?? 'http://127.0.0.1:3101'} />
    </SafeAreaProvider>
  )
}
