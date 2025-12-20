import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated"

import { useEffect } from "react";

export function AnimatedEmoji({emoji="👋", duration=500, iteration=4}){
    const rotation = useSharedValue(0);

    useEffect(()=>{

        rotation.value = withRepeat(
            withSequence(
                withTiming(45,{duration: duration / 2}), // 45 degrees
                withTiming(0, {duration: duration / 2}),
            ),
            iteration,
            true // Auto-Reverse
        );
    }, []);

    const animatedStyle = useAnimatedStyle(()=>{
        return{
            transform: [{rotate: `${rotation.value}deg`}]
        }
    });

    return(
        <Animated.Text
            style={[
                {
                    fontSize: 28,
                    lineHeight: 32,
                },
                animatedStyle,
            ]}
        >
            {emoji}
        </Animated.Text>
    );
}