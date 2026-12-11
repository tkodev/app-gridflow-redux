import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import type { HealthResponse } from '@gridflow/contracts'

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f7f8f4' },
  root: { flex: 1, justifyContent: 'center', padding: 28, gap: 18 },
  title: { fontSize: 36, fontWeight: '700', color: '#19332b' },
  subtitle: { fontSize: 22, color: '#19332b' },
  body: { fontSize: 16, lineHeight: 24, color: '#40584f' },
  button: { backgroundColor: '#19332b', borderRadius: 12, padding: 16, alignItems: 'center' },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' }
})

type FoundationScreenProps = {
  apiUrl: string
  content: {
    title: string
    subtitle: string
    description: string
    check: string
    checking: string
    connected: string
    unavailable: string
    invalid: string
  }
}

export function FoundationScreen({ apiUrl, content }: FoundationScreenProps) {
  // hooks
  const [checking, setChecking] = useState(false)
  const [message, setMessage] = useState('')

  // handlers
  async function check() {
    setChecking(true)
    setMessage('')
    try {
      const response = await fetch(`${apiUrl}/health`, { signal: AbortSignal.timeout(10_000) })
      if (!response.ok) throw new Error(content.unavailable)
      const health = await response.json() as Partial<HealthResponse>
      setMessage(health.service === 'api' && health.status === 'ok' ? content.connected : content.invalid)
    } catch {
      setMessage(content.unavailable)
    } finally {
      setChecking(false)
    }
  }

  // jsx
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        <Text accessibilityRole="header" style={styles.title}>{content.title}</Text>
        <Text style={styles.subtitle}>{content.subtitle}</Text>
        <Text style={styles.body}>{content.description}</Text>
        <Pressable accessibilityRole="button" accessibilityState={{ disabled: checking, busy: checking }}
          disabled={checking} onPress={check} style={styles.button}>
          <Text style={styles.buttonText}>{checking ? content.checking : content.check}</Text>
        </Pressable>
        <Text accessibilityLiveRegion="polite" style={styles.body}>{message}</Text>
      </View>
    </SafeAreaView>
  )
}
