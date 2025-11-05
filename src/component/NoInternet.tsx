// components/NoInternet.tsx
import React, { useEffect, useState, ReactNode, useCallback } from "react";
import { Modal, View, Text, Button, StyleSheet } from "react-native";
import {
  useNavigation,
  CommonActions,
  useFocusEffect,
} from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import { API } from "@utils/index";
import { moderateScale } from "@utils/responsive";

interface NoInternetProps {
  children: ReactNode;
}

const NoInternet: React.FC<NoInternetProps> = ({ children }) => {
  const navigation = useNavigation();
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOffline(!state.isConnected);
    });
    return () => unsubscribe();
  }, []);
  const reloadScreen = () => {
    setApiError(null);
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: navigation.getState().routes[navigation.getState().index]
              .name,
          },
        ],
      })
    );
  };
  const checkInternet = () => {
    NetInfo.fetch().then((state) => {
      setIsOffline(state.isConnected === false);
    });
  };

  useFocusEffect(
    useCallback(() => {
      checkInternet(); // akan terpanggil ulang setiap kali screen ini difokuskan
    }, [])
  );
  useEffect(() => {
    if (!isOffline) {
      const timer = setTimeout(() => {
        checkInternet();
      }, 2000); // 2 detik setelah koneksi pulih baru cek backend

      return () => clearTimeout(timer);
    }
  }, [isOffline]);

  const dismiss = () => setApiError(null);

  return (
    <>
      {children}
      <Modal
        visible={isOffline || !!apiError}
        transparent
        animationType="slide"
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.title}>Terjadi Kesalahan</Text>
            <Text style={styles.message}>
              {isOffline ? "Tidak ada koneksi internet." : apiError}
            </Text>
            <View style={styles.buttons}>
              {!isOffline && <Button title="Tutup" onPress={dismiss} />}
              <Button title="Coba Lagi" onPress={reloadScreen} />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "#000000aa",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    elevation: 10,
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "bold",
    marginBottom: 12,
  },
  message: {
    fontSize: moderateScale(16),
    textAlign: "center",
    marginBottom: 24,
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
});

export default NoInternet;
