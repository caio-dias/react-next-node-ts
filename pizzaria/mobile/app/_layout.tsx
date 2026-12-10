import { colors } from "@/constants/Theme";
// contexto do auth, util para usar suas props e funcoes, nas paginas que ele engloba
import { AuthProvider } from "@/contexts/AuthContext";
import { Stack } from "expo-router"; // seta a navegacao em pilha
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="(authenticated)" />
      </Stack>
    </AuthProvider>
  );
}
