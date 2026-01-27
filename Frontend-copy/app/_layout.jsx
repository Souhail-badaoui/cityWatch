import { Stack } from "expo-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();

export default function Layout(){
    return (
        <QueryClientProvider client={queryClient}>
        <Stack>
            <Stack.Screen name="index" options={{headerShown:false}} />
            <Stack.Screen name="welcome" options={{headerShown:false}}/>
            <Stack.Screen name="login" options={{headerShown:false}}/>
            <Stack.Screen name="register" options={{headerShown:false}}/>
            <Stack.Screen name="reportList" options={{headerShown:false}}/>
            <Stack.Screen name="report/[id]" options={{headerShown:false}}/>
            <Stack.Screen name="reportCreate" options={{headerShown:false}}/>
            <Stack.Screen name="profile" options={{headerShown:false}}/>
        </Stack>
        </QueryClientProvider>
    )
}   