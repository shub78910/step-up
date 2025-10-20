import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'step_tracker_data';

export interface DailySteps {
    [date: string]: number; // e.g., { "2025-10-20": 8500 }
}

// Get today's date in YYYY-MM-DD format
export function getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
}

// Load all step data
export async function loadStepData(): Promise<DailySteps> {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch (error) {
        console.error('Error loading step data:', error);
        return {};
    }
}

// Save step data for a specific date
export async function saveStepsForDate(date: string, steps: number): Promise<void> {
    try {
        const allData = await loadStepData();
        allData[date] = steps;
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
        console.log(`Saved ${steps} steps for ${date}`);
    } catch (error) {
        console.error('Error saving step data:', error);
    }
}

// Get steps for a specific date
export async function getStepsForDate(date: string): Promise<number> {
    const allData = await loadStepData();
    return allData[date] || 0;
}

// Get last N days of data
export async function getLastNDays(n: number): Promise<{ date: string; steps: number }[]> {
    const allData = await loadStepData();
    const result: { date: string; steps: number }[] = [];

    for (let i = n - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        result.push({
            date: dateStr,
            steps: allData[dateStr] || 0,
        });
    }

    return result;
}