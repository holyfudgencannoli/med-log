import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, theme } from '../config/theme';
import { ScreenPrimative } from '../shared/components/screen-primative';
import { useState } from 'react';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import MainScreen from '../screens/main';
import { migrateDbIfNeeded } from '../db/migrations';
import Navigation, { MainStack } from './navigation';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  
  
	const handleInit = async (db) => {
    console.log("Initializing...")
		try {
			await migrateDbIfNeeded(db);
			console.log("✅ Migration complete!");
		} catch (err) {
			console.error("❌ Migration failed:", err);
		} 
  }

  return (
    <SQLiteProvider databaseName='meds_log.db' onInit={handleInit}>
        {/* <MainScreen /> */}
        <Navigation />
    </SQLiteProvider>
  );
}

