import { useEffect, useState } from "react";
import {
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useProfile } from "../../context/ProfileContext";

export default function PerfilScreen() {
  const { profile, updateProfile } = useProfile();

  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setBio(profile.bio || "");
    setPhone(profile.phone || "");
  }, [profile]);

  const handleSalvar = () => {
    updateProfile({ bio, phone });
    alert("Perfil atualizado com sucesso!");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#f5f5f5" }}
      contentContainerStyle={{ padding: 24 }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 24 }}>
        Meu Perfil
      </Text>

      <Text style={{ marginBottom: 6, fontWeight: "600" }}>Tipo</Text>
      <Text style={{ marginBottom: 16 }}>
        {profile.userType === "volunteer"
          ? "Voluntário"
          : profile.userType === "senior"
          ? "Idoso"
          : "Não definido"}
      </Text>

      <Text style={{ marginBottom: 6, fontWeight: "600" }}>
        Data de Nascimento
      </Text>
      <Text style={{ marginBottom: 16 }}>
        {profile.dateOfBirth || "Não informado"}
      </Text>

      <Text style={{ marginBottom: 6, fontWeight: "600" }}>Endereço</Text>
      <Text style={{ marginBottom: 16 }}>
        {profile.address || "Não informado"}
      </Text>

      <View style={{ marginBottom: 16 }}>
        <Text style={{ marginBottom: 6, fontWeight: "600" }}>Telefone</Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          style={{
            backgroundColor: "#fff",
            padding: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#ddd",
          }}
        />
      </View>

      <View style={{ marginBottom: 24 }}>
        <Text style={{ marginBottom: 6, fontWeight: "600" }}>Bio</Text>
        <TextInput
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
          style={{
            backgroundColor: "#fff",
            padding: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#ddd",
            textAlignVertical: "top",
          }}
        />
      </View>

      <TouchableOpacity
        onPress={handleSalvar}
        style={{
          backgroundColor: "#3b82f6",
          padding: 16,
          borderRadius: 12,
        }}
      >
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          Salvar Alterações
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}