import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [total, setTotal] = useState<number | null>(null);
  const [error, setError] = useState('');

  function calculateDiscount() {
    const priceAmount = Number(price.replace(',', '.'));
    const discountPercent = Number(discount.replace(',', '.'));

    if (!price.trim() || !discount.trim() || !Number.isFinite(priceAmount) || !Number.isFinite(discountPercent)) {
      setError('Escribe un precio y un porcentaje válidos.');
      setTotal(null);
      return;
    }

    if (priceAmount < 0 || discountPercent < 0 || discountPercent > 100) {
      setError('Usa un precio positivo y un descuento entre 0 y 100%.');
      setTotal(null);
      return;
    }

    setError('');

    // Ejercicio: resta puntos porcentuales como si fueran pesos.
    // El test de Maestro espera que el descuento se aplique al precio.
    const calculatedTotal = priceAmount - discountPercent;
    setTotal(calculatedTotal);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.eyebrow}>PRÁCTICA MÓVIL · EXPO + MAESTRO</Text>
          <Text accessibilityRole="header" testID="screen-title" style={styles.title}>
            Calculadora de descuentos
          </Text>
          <Text style={styles.intro}>
            Criterio: $250.00 con 10% de descuento debe dar $225.00.
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>Precio original (MXN)</Text>
            <TextInput
              accessibilityLabel="Precio original (MXN)"
              testID="price-input"
              value={price}
              onChangeText={setPrice}
              placeholder="250"
              keyboardType="decimal-pad"
              returnKeyType="next"
              style={styles.input}
            />

            <Text style={[styles.label, styles.secondLabel]}>Descuento (%)</Text>
            <TextInput
              accessibilityLabel="Descuento (%)"
              testID="discount-input"
              value={discount}
              onChangeText={setDiscount}
              placeholder="10"
              keyboardType="decimal-pad"
              returnKeyType="done"
              style={styles.input}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Calcular descuento"
              testID="calculate-button"
              onPress={calculateDiscount}
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
              <Text style={styles.buttonText}>Calcular descuento</Text>
            </Pressable>

            {error ? (
              <Text accessibilityRole="alert" testID="error-text" style={styles.error}>
                {error}
              </Text>
            ) : null}

            {total !== null ? (
              <View style={styles.result}>
                <Text style={styles.resultLabel}>RESULTADO</Text>
                <Text
                  accessibilityRole="text"
                  testID="result-text"
                  style={styles.resultText}
                >
                  Total a pagar: ${total.toFixed(2)} MXN
                </Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.footer}>
            La prueba está en .maestro/discount-calculator.yaml.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f7fb' },
  flex: { flex: 1 },
  content: { flexGrow: 1, padding: 24, paddingTop: 36 },
  eyebrow: { color: '#5c6f91', fontSize: 12, fontWeight: '700', letterSpacing: 1.2 },
  title: { color: '#14233f', fontSize: 30, fontWeight: '800', lineHeight: 36, marginTop: 12 },
  intro: { color: '#52627a', fontSize: 16, lineHeight: 23, marginTop: 10 },
  form: { backgroundColor: '#ffffff', borderColor: '#e0e6ef', borderRadius: 18, borderWidth: 1, marginTop: 26, padding: 20 },
  label: { color: '#263754', fontSize: 14, fontWeight: '700', marginBottom: 8 },
  secondLabel: { marginTop: 18 },
  input: { backgroundColor: '#f8faff', borderColor: '#cad5e5', borderRadius: 10, borderWidth: 1, color: '#14233f', fontSize: 18, minHeight: 52, paddingHorizontal: 14 },
  button: { alignItems: 'center', backgroundColor: '#315ed6', borderRadius: 10, justifyContent: 'center', marginTop: 22, minHeight: 54 },
  buttonPressed: { opacity: 0.82 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  error: { color: '#a62828', fontSize: 14, marginTop: 14 },
  result: { backgroundColor: '#eff6ff', borderColor: '#cadcff', borderRadius: 12, borderWidth: 1, marginTop: 18, padding: 16 },
  resultLabel: { color: '#52627a', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  resultText: { color: '#14233f', fontSize: 18, fontWeight: '800', marginTop: 6 },
  footer: { color: '#77859a', fontSize: 12, marginTop: 22, textAlign: 'center' },
});
