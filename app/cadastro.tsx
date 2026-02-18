import type { UserModel } from "@/model/UserModel";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useState } from "react";
import { USER_TYPES } from "../constants/userTypesConst";

import {
  ActivityIndicator,
  Button,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import DateTimePicker from '@react-native-community/datetimepicker';
import { BackendAdapter } from "../context/adapter/BackendAdapter";



type UserType = typeof USER_TYPES[keyof typeof USER_TYPES];

export default function Cadastro() {
  
  const router = useRouter();
  const user = {} as UserModel; // Aqui você pode pegar o usuário globalmente

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  
  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios'); // Keep picker open on iOS for inline mode
    setDate(currentDate);
  };

  const showDatepicker = () => {
    setShowPicker(true);
  };

  const [userType, setUserType] = useState<UserType>();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Básico
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [phone, setPhone] = useState("");

  // Localização
  const [latitude, setLatitude] = useState<number | undefined>();
  const [longitude, setLongitude] = useState<number | undefined>();
  const [address, setAddress] = useState("");

  // Perfil
  const [bio, setBio] = useState("");
  const [interesses, setInteresses] = useState<string[]>([]);

  const interestOptions = [
    "Leitura",
    "Caminhadas",
    "Jogos",
    "Música",
    "Companhia",
  ];

  const toggleInterest = (interest: string) => {
    setInteresses((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const requestLocation = async () => {
    setLoading(true);
    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        alert("Permissão negada.");
        setLoading(false);
        return;
      }

      const location =
        await Location.getCurrentPositionAsync({});

      setLatitude(location.coords.latitude);
      setLongitude(location.coords.longitude);

      setAddress("Localização obtida com sucesso");
    } catch (error) {
      alert("Erro ao obter localização.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else router.back();
  };


  const handleFinish = (backend: BackendAdapter) => {
    console.log(step, loading, nome, email, dateOfBirth, phone, latitude, longitude, address, bio, interesses, userType);
    const currentYearDate = new Date().getFullYear();
    const birthYear = new Date(date).getFullYear();
    user.name = nome;
    user.email = email;
    user.age = currentYearDate - birthYear;
    user.bio = bio;
    user.userType = userType || USER_TYPES.VOLUNTARIO;

    backend.register(user);
    
    // Aqui depois você pode salvar globalmente
    router.replace("/");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F4F8FB" }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Indicador */}
        <View style={styles.progressContainer}>
          {[1, 2, 3].map((s) => (
            <View
              key={s}
              style={[
                styles.progressBar,
                { backgroundColor: s <= step ? "#4CAF50" : "#ddd" },
              ]}
            />
          ))}
        </View>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <Text style={styles.title}>Cadastro</Text>

            <TextInput
              placeholder="Nome completo"
              value={nome}
              onChangeText={setNome}
              style={styles.input}
            />

            <TextInput
              placeholder="E-mail"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />

            <TextInput
              placeholder="Data de nascimento"
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
              style={styles.input}
            />

            
            <View>
              <Button onPress={showDatepicker} title="Select Date" />
              <Text>Selected Date: {date.toLocaleDateString()}</Text>

              {showPicker && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={date}
                  mode="date" // can be "date", "time", or "datetime"
                  is24Hour={true}
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'} // 'spinner' is often preferred for iOS
                  onChange={onChange}
                />
              )}
            </View>


            <TextInput
              placeholder="Telefone"
              value={phone}
              onChangeText={setPhone}
              style={styles.input}
            />
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <Text style={styles.title}>Localização</Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={requestLocation}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>
                  Obter Localização
                </Text>
              )}
            </TouchableOpacity>

            {latitude && (
              <Text style={styles.success}>
                Localização capturada ✓
              </Text>
            )}
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <Text style={styles.title}>Perfil</Text>

            <TextInput
              placeholder="Bio"
              value={bio}
              onChangeText={setBio}
              multiline
              style={[styles.input, { height: 100 }]}
            />



            <View style={styles.tagsContainer}>
              {interestOptions.map((interest) => (
                <TouchableOpacity
                  key={interest}
                  onPress={() => toggleInterest(interest)}
                  style={[
                    styles.tag,
                    {
                      backgroundColor: interesses.includes(
                        interest
                      )
                        ? "#4CAF50"
                        : "#fff",
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: interesses.includes(interest)
                        ? "#fff"
                        : "#000",
                    }}
                  >
                    {interest}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            
            <View>
              <Text style={styles.title}>Tipo de perfil</Text>
              {Object.entries(USER_TYPES).map(([key, value]) => (
                <TouchableOpacity
                  key={key}
                  onPress={() => setUserType(value)}
                  style={[
                    styles.primaryButton,
                    {
                      backgroundColor:
                        userType === value ? "#4CAF50" : "#fff",
                      borderColor: userType === value ? "#4CAF50" : "#ddd",
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: userType === value ? "#fff" : "#000",
                      fontWeight: "600",
                    }}
                  >
                    {key.toLowerCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* Botões */}
        <View style={styles.navButtons}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleBack}
          >
            <Text>Voltar</Text>
          </TouchableOpacity>

          {step < 3 ? (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleNext}
            >
              <Text style={styles.buttonText}>Próximo</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleFinish}
            >
              <Text style={styles.buttonText}>Finalizar</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: "#4CAF50",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  secondaryButton: {
    backgroundColor: "#ddd",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  success: {
    marginTop: 10,
    color: "green",
  },
  navButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 10,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },
  progressBar: {
    width: 40,
    height: 4,
    marginHorizontal: 4,
    borderRadius: 2,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  tag: {
    padding: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});