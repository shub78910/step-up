import { Pedometer } from "expo-sensors";
import { useEffect, useRef, useState } from "react";
import { Linking, Platform } from "react-native";

type StepSubscription = { remove: () => void } | null;

export function useStepTracker() {
    const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
    const [stepCount, setStepCount] = useState(0);
    const subscriptionRef = useRef<StepSubscription>(null);

    useEffect(() => {
        let isMounted = true;

        async function startTracking() {
            const available = await Pedometer.isAvailableAsync();
            if (!isMounted) return;
            setIsAvailable(available);

            if (!available) return;

            const { status, canAskAgain } = await Pedometer.requestPermissionsAsync();
            if (!isMounted) return;

            if (status !== "granted") {
                if (canAskAgain) {
                    const retry = await Pedometer.requestPermissionsAsync();
                    if (!isMounted) return;
                    if (retry.status !== "granted") {
                        alert("Permission denied. Step tracking won't work until granted.");
                        return;
                    }
                } else {
                    alert("Please enable 'Physical Activity' permission in settings.");
                    if (Platform.OS === "android") {
                        Linking.openSettings();
                    }
                    return;
                }
            }

            subscriptionRef.current = Pedometer.watchStepCount((result) => {
                console.log("Step update:", result.steps);
                if (!isMounted) return;
                setStepCount(result.steps);
            });
        }

        startTracking();

        return () => {
            isMounted = false;
            if (subscriptionRef.current) {
                subscriptionRef.current.remove();
                subscriptionRef.current = null;
            }
        };
    }, []);

    return { isAvailable, stepCount } as const;
}


