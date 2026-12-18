import { FontAwesome6 } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Alert, Button, Image, Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

SplashScreen.preventAutoHideAsync();

const mainImagePath = require("./assets/images/main-image.jpg");

export default function App() {

  const [loaded, error] = useFonts({
    'Montserrat-Bold': require("./assets/fonts/Montserrat-Bold.ttf"),
    'Montserrat-Light': require("./assets/fonts/Montserrat-Light.ttf"),
  });

  useEffect(
    () => {
      if (loaded || error) {
        SplashScreen.hideAsync();
      }
    }, [loaded, error]
  );

  if (!loaded && !error) {
    return null;
  }

  return (
    <View style={stylesheet.view1}>
      <Image source={mainImagePath} style={stylesheet.image1} alt={"Image"} />

      <Text style={stylesheet.text1}>Sign In</Text>
      <Text style={stylesheet.text2}>Hello! Welcome to Our Mobile App. Please fill your details to continue.</Text>

      <Text style={stylesheet.text2}>Mobile</Text>
      <TextInput style={stylesheet.input1} inputMode={"tel"} maxLength={10} />
      <Text style={stylesheet.text2}>Password</Text>
      <TextInput style={stylesheet.input1} secureTextEntry={true} />

      <Pressable style={stylesheet.pressable1} onPress={
        () => {
          Alert.alert("Testing", "Success!");
        }
      }>
        <FontAwesome6 name={"circle-user"} size={20} color={"white"} />
        <Text style={stylesheet.pressableText1}>Sign In</Text>
      </Pressable>
    </View>
  );
}

const stylesheet = StyleSheet.create({
  view1: {
    flex: 1,
    rowGap: 15,
    paddingHorizontal: 20,
    justifyContent: "center",
  },

  text1: {
    fontSize: 28,
    color: "blue",
    fontFamily: "Montserrat-Bold",
  },

  text2: {
    fontSize: 20,
    fontFamily: "Montserrat-Light",
  },

  input1: {
    width: "100%",
    height: 48,
    borderStyle: "solid",
    borderWidth: 2,
    fontSize: 18,
    paddingStart: 10,
    borderRadius: 10,
    fontFamily: "Montserrat-Light",
  },

  pressable1: {
    backgroundColor: "#000080",
    height: 48,
    borderWidth: 2,
    borderColor: "#5B7C99",
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    columnGap: 10,
  },

  pressableText1: {
    fontSize: 20,
    color: "white",
    fontFamily: "Montserrat-Bold"
  },

  image1: {
    width: "100%",
    height: 300,
    alignSelf: "center",
    marginBottom: 15,
  },
});
