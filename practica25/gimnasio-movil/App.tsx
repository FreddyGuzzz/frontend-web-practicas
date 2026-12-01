import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { TarjetaClase } from './src/componentes/TarjetaClase.tsx';
import { useClases } from './src/hooks/useClases.ts';
import { useDistancia } from './src/hooks/useDistancia.ts';

export default function App() {
  const { clases, cargando, error, reintentar } = useClases();
  const distancia = useDistancia();
  const [abierta, setAbierta] = useState<number | null>(null);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={estilos.pantalla}>
        <StatusBar style="light" />
        <View style={estilos.encabezado}>
          <Text style={estilos.titulo}>Gimnasio Titanes</Text>
          <Text style={estilos.distancia}>
            {distancia.tipo === 'buscando' && 'Buscando tu ubicación…'}
            {distancia.tipo === 'sin-permiso' && 'Sin permiso de ubicación'}
            {distancia.tipo === 'error' && distancia.mensaje}
            {distancia.tipo === 'listo' && `Estás a ${distancia.km.toFixed(1)} km del gimnasio`}
          </Text>
        </View>

        {cargando ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : error ? (
          <View style={estilos.error}>
            <Text style={estilos.errorTexto}>{error}</Text>
            <Pressable onPress={reintentar} style={estilos.boton}>
              <Text style={estilos.botonTexto}>Reintentar</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={clases}
            keyExtractor={(c) => String(c.id)}
            contentContainerStyle={{ padding: 16 }}
            refreshing={cargando}
            onRefresh={reintentar}
            renderItem={({ item }) => (
              <TarjetaClase
                clase={item}
                abierta={abierta === item.id}
                onPress={() => setAbierta(abierta === item.id ? null : item.id)}
              />
            )}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#f4f7fa' },
  encabezado: { backgroundColor: '#0f2233', padding: 16, gap: 4 },
  titulo: { color: '#fff', fontSize: 22, fontWeight: '800' },
  distancia: { color: '#9ab1c6', fontSize: 13 },
  error: { padding: 24, alignItems: 'center', gap: 16 },
  errorTexto: { color: '#b42318', textAlign: 'center', fontSize: 15 },
  boton: { backgroundColor: '#0f2233', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  botonTexto: { color: '#fff', fontWeight: '700' },
});
