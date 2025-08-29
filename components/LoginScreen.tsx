import React, { useState } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import {
  Button,
  Card,
  Paragraph,
  TextInput,
  Title
} from "react-native-paper";

interface LoginScreenProps {
  setIsLoggedIn: (value: boolean) => void;
}

export default function LoginScreen({ setIsLoggedIn }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (email !== "test@example.com" || password !== "123456") {
      Alert.alert(
        "Error",
        "Invalid credentials\n\nUse:\nEmail: test@example.com\nPassword: 123456"
      );
      return;
    }

    setLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.content}>
          <Title style={styles.title}>👋 Welcome Back</Title>
          <Paragraph style={styles.subtitle}>
            Sign in to continue to your account
          </Paragraph>

          <Card style={styles.card}>
            <Card.Content>
              <TextInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                mode="outlined"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                left={<TextInput.Icon icon="email" />}
              />

              <TextInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                style={styles.input}
                secureTextEntry
                autoComplete="password"
                left={<TextInput.Icon icon="lock" />}
              />

              {/* <HelperText type="info" style={styles.helper}>
                Demo Account ↓ {"\n"}
                Email: test@example.com {"\n"}
                Password: 123456
              </HelperText> */}

              <Button
                mode="contained"
                onPress={handleLogin}
                style={styles.button}
                loading={loading}
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>

              <Paragraph style={styles.footerText}>
                Forgot your password?
              </Paragraph>
            </Card.Content>
          </Card>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDE7F6", // light purple shade for modern feel
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
    color: "#6200ee",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 30,
    color: "#555",
    fontSize: 15,
  },
  card: {
    elevation: 6,
    borderRadius: 16,
    paddingVertical: 20,
  },
  input: {
    marginBottom: 14,
    backgroundColor: "#fff",
  },
  helper: {
    marginBottom: 18,
    textAlign: "center",
    color: "#777",
  },
  button: {
    paddingVertical: 6,
    borderRadius: 10,
  },
  footerText: {
    marginTop: 18,
    textAlign: "center",
    color: "#6200ee",
    fontSize: 14,
  },
});
