import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Adicionar from "./telas/adicionar";
import Visualizar from "./telas/visualizar";
import { initDB } from "./config/database";
import { MaterialIcons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function App() {
  useEffect(() => {
    initDB().catch(err => console.log("Erro initDB no App:", err));
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarHideOnKeyboard: true,

          tabBarIcon: ({ focused, size }) => {
            let iconName;

            if (route.name === "Adicionar Livro") {
              iconName = focused ? "add-circle" : "add-circle-outline";
            } else if (route.name === "Meus Livros") {
              iconName = "menu-book";
            }

            return (
              <MaterialIcons
                name={iconName}
                size={size}
                color={focused ? "#3b2214" : "#705846"}
              />
            );
          },

          tabBarActiveTintColor: "#3b2214",
          tabBarInactiveTintColor: "#cbb8a5",
          tabBarStyle: {
            backgroundColor: "#f5ebe1",
            borderTopWidth: 1,
            borderTopColor: "#d6c3b4",
            height: 60,
            paddingBottom: 5,
            paddingTop: 5,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "bold",
          },
        })}
      >
        <Tab.Screen name="Adicionar Livro" component={Adicionar} />
        <Tab.Screen name="Meus Livros" component={Visualizar} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
