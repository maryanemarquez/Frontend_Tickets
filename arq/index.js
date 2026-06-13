// index.js
// Ponto de entrada do aplicativo.
// O Expo (e o React Native) procura este arquivo primeiro ao iniciar o app.
// Ele simplesmente registra o componente principal (App) com um nome.
 
import { registerRootComponent } from 'expo';
 
import App from './App';
 
// registerRootComponent faz duas coisas:
// 1. Chama AppRegistry.registerComponent('main', () => App)  ← padrão do React Native
// 2. Garante que o ambiente do Expo está corretamente configurado
//    (tanto no Expo Go quanto em builds standalone)
registerRootComponent(App);