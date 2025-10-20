import { ExpoRoot } from 'expo-router';
import React from 'react';

export default function App() {
    return <ExpoRoot context={require.context('./app')} />;
}

