import { LoadingOverlay } from "@/components/LoadingOverlay";
import ThemedStatusBar from "@/components/StatusBar";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedInput } from "@/components/ThemedInput";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";
import { Formik } from "formik";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import * as Yup from "yup";

// Validation schema
const LoginSchema = Yup.object().shape({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
});

const LoginPage = () => {
    const { login } = useAuth();

    const handleSubmit = async (values: { username: string; password: string },
        { setSubmitting, setErrors }: any) => {
        try {
            const response = await login(values.username, values.password);
            if (response !== "success") {
                setErrors({ username: response }); // server error
            }
        } catch (err: any) {
            setErrors({ username: err?.response?.data?.error?.message || "Unexpected error" });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <ThemedStatusBar />
            <ThemedView style={styles.page}>
                <Formik
                    initialValues={{ username: "", password: "" }}
                    validationSchema={LoginSchema}
                    onSubmit={handleSubmit}
                >
                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
                        <>
                            <LoadingOverlay visible={isSubmitting} />

                            {/* Header */}
                            <ThemedView style={styles.Header}>
                                <ThemedText type="title">Multi Bill Scanner</ThemedText>
                            </ThemedView>

                            {/* Form */}
                            <ThemedView style={styles.container}>
                                <ThemedText type="subtitle" style={styles.subtitle}>Login!</ThemedText>

                                <ThemedInput
                                    placeholder="Username"
                                    value={values.username}
                                    onChangeText={handleChange("username")}
                                    onBlur={handleBlur("username")}
                                    error={touched.username && errors.username ? errors.username : undefined}
                                />
                                <ThemedInput
                                    placeholder="Password"
                                    secureTextEntry
                                    value={values.password}
                                    onChangeText={handleChange("password")}
                                    onBlur={handleBlur("password")}
                                    error={touched.password && errors.password ? errors.password : undefined}
                                />

                                {/* Sign Up Link */}
                                <View style={styles.LinkContainer}>
                                    <TouchableOpacity onPress={() => router.push("/register")}>
                                        <ThemedText type="link" style={{ fontSize: 13 }}>
                                            New Here? Sign Up
                                        </ThemedText>
                                    </TouchableOpacity>
                                </View>

                                {/* Submit button */}
                                <ThemedButton
                                    style={{ width: '85%' }}
                                    title={isSubmitting ? "Logging in..." : "Login"}
                                    onPress={handleSubmit as any}
                                    disabled={isSubmitting}
                                />
                            </ThemedView>

                            {/* Extra Info */}
                            <View style={styles.infoContainer}>
                                <ThemedText type="muted" style={styles.infoText}>Your data is secure</ThemedText>
                                <ThemedText type="muted" style={styles.footerText}>Powered by Waqas Enterprises</ThemedText>
                            </View>
                        </>
                    )}
                </Formik>
            </ThemedView>
        </>
    );
};

export default LoginPage;

const styles = StyleSheet.create({
    page: { flex: 1, width: "100%", alignItems: "center", justifyContent: "center", paddingHorizontal: 20, paddingTop: 40 },
    Header: { width: "100%", justifyContent: "flex-end", alignItems: "center", gap: 5, marginBottom: 20 },
    subtitle: { fontSize: 20, opacity: 0.8 },
    container: { width: "85%", height: "60%", gap: 15, marginBottom: 20, justifyContent: "center", alignItems: "center" },
    infoContainer: { width: "85%", alignItems: "center", marginTop: 20, gap: 4 },
    infoText: { textAlign: "center", opacity: 0.7 },
    footerText: { textAlign: "center", opacity: 0.6, fontSize: 12 },
    LinkContainer: { width: "100%", alignItems: "flex-end" },
});