// ╔══════════════════════════════════════════════════════════════╗
// ║  App.js  —  Ponto de entrada do aplicativo Frontend Tickets  ║
// ║  Usa react-navigation para gerenciar as telas do app         ║
// ╚══════════════════════════════════════════════════════════════╝

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import TelaLogin   from './src/telas/issoeumatentativa/TelaLogin';
import TelaTarefas from './src/telas/issoeumatentativa/TelaTarefas';
import TelaEquipe  from './src/telas/issoeumatentativa/TelaEquipe';
import TelaConta   from './src/telas/issoeumatentativa/TelaConta';

// ── NOVO: importa o provider do contexto de autenticação ────────────────────
import { AuthProvider } from './src/contextos/AuthContext';
// ────────────────────────────────────────────────────────────────────────────

import cores from './src/constantes/cores';

function TelaCadastro() {
  return (
    <View style={estilos.centralizado}>
      <Text style={estilos.textoPlaceholder}>Tela de Cadastro</Text>
      <Text style={estilos.textoSub}>(em construção)</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

function NavegacaoAbas() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: '#888888',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E5E5',
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tab.Screen name="Tarefas" component={TelaTarefas} options={{ tabBarLabel: 'Tarefas' }} />
      <Tab.Screen name="Equipe"  component={TelaEquipe}  options={{ tabBarLabel: 'Equipe'  }} />
      <Tab.Screen name="Conta"   component={TelaConta}   options={{ tabBarLabel: 'Conta'   }} />
    </Tab.Navigator>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // ── NOVO: AuthProvider envolve tudo para que useAuth() funcione
    //    em qualquer tela — TelaLogin, TelaTarefas, TelaConta, etc. ──────────
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Login"    component={TelaLogin}     />
          <Stack.Screen name="Cadastro" component={TelaCadastro}  />
          <Stack.Screen name="Abas" component={NavegacaoAbas} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
    // ────────────────────────────────────────────────────────────────────────
  );
}

const estilos = StyleSheet.create({
  centralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
  },
  textoPlaceholder: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333333',
  },
  textoSub: {
    fontSize: 14,
    color: '#888888',
    marginTop: 8,
  },
});
