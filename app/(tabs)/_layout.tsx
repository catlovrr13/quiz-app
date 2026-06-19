import { Tabs } from "expo-router";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const items = [
    {
        page: "index",
        label: "Home",
        icon: "home",
    },
    {
        page: "about",
        label: "About",
        icon: "quiz",
    }
]

export default function TabLayout() {
    return (
        <Tabs
        screenOptions ={{
            tabBarActiveTintColor: "#CD2C58",
            tabBarInactiveTintColor: "#777",
            tabBarStyle: {
                backgroundColor: "#FFF0F5",
                borderTopLeftRadius: 15,
                borderTopRightRadius: 15,
                height: 60,
                paddingBottom: 5,
            },
            headerShown: false,
        }}
        >
            {items.map((item, index) => (
                <Tabs.Screen 
                key={item.page + index}
                name={item.page as any}
                options ={{
                    tabBarLabel: item.label,
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons 
                        name={item.icon as any}
                        color={color}
                        size={size}
                        />
                    ),
                }}
                />
            ))}
        </Tabs>
    );
}