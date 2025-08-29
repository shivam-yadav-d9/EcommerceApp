import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import {
  Avatar,
  Button,
  Card,
  Divider,
  List,
  Paragraph,
  Title,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Card style={styles.profileCard}>
          <Card.Content style={styles.profileHeader}>
            <Avatar.Text size={80} label="TU" style={styles.avatar} />
            <Title style={styles.profileName}>Test User</Title>
            <Paragraph style={styles.profileEmail}>test@example.com</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.menuCard}>
          <List.Item
            title="My Orders"
            description="View your order history"
            left={props => <List.Icon {...props} icon="package-variant" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
          <Divider />
          <List.Item
            title="Account Settings"
            description="Manage your account"
            left={props => <List.Icon {...props} icon="account-cog" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
          <Divider />
          <List.Item
            title="Notifications"
            description="Notification preferences"
            left={props => <List.Icon {...props} icon="bell" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
          <Divider />
          <List.Item
            title="Help & Support"
            description="Get help and support"
            left={props => <List.Icon {...props} icon="help-circle" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
          <Divider />
          <List.Item
            title="About"
            description="App version and info"
            left={props => <List.Icon {...props} icon="information" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
        </Card>

        <Card style={styles.appInfoCard}>
          <Card.Content>
            <Title style={styles.appTitle}>Mini E-Commerce</Title>
            <Paragraph style={styles.appVersion}>Version 1.0.0</Paragraph>
            <Paragraph style={styles.appDescription}>
              A simple e-commerce app built with React Native and Expo Router
            </Paragraph>
          </Card.Content>
        </Card>

        <Button
          mode="outlined"
          onPress={() => {}}
          style={styles.logoutButton}
          textColor="#ff4444"
        >
          Logout
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  profileCard: {
    marginBottom: 16,
    elevation: 2,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    backgroundColor: '#6200ee',
  },
  profileName: {
    marginTop: 12,
    fontSize: 24,
  },
  profileEmail: {
    color: '#666',
    fontSize: 16,
  },
  menuCard: {
    marginBottom: 16,
    elevation: 2,
  },
  appInfoCard: {
    marginBottom: 16,
    elevation: 2,
  },
  appTitle: {
    textAlign: 'center',
    color: '#6200ee',
  },
  appVersion: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
  },
  appDescription: {
    textAlign: 'center',
    color: '#888',
    fontSize: 12,
    marginTop: 8,
  },
  logoutButton: {
    marginTop: 20,
    marginBottom: 40,
    borderColor: '#ff4444',
  },
});