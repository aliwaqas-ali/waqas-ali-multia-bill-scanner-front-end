import ThemedStatusBar from "@/components/StatusBar";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedInput } from "@/components/ThemedInput";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";
import { Formik } from "formik";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import * as Yup from "yup";

// Validation schema
const RegisterSchema = Yup.object().shape({
    fullName: Yup.string()
        .min(2, "must be at least 2 characters")
        .max(15, "can't be more than 15 characters")
        .required("Name is required"),

    username: Yup.string()
        .trim()
        .min(4, "username can't be less than 4 characters")
        .max(12, "username can't be more than 12 characters")
        .required("Username is required"),

    email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

    password: Yup.string()
        .min(6, "password can't be less than 6 characters")
        .max(15, "password can't be more than 15 characters")
        .required("Password is required"),
});

const RegisterPage = () => {
    let { register } = useAuth()
    const [registerError, setRegisterError] = useState<string | null>(null);
    const handleRegister = async (values: any, setSubmitting: any, setErrors: any) => {
        const response = await register(values.fullName, values.username, values.email, values.password)
        if (response !== "success") {
            setRegisterError(response);
        }
    };

    return (
        <>
            <ThemedStatusBar />
            <ThemedView style={styles.page}>
                {/* Header */}
                <ThemedView style={styles.Header}>
                    <ThemedText type="title">Multi Bill Scanner</ThemedText>
                </ThemedView>

                {/* Form */}
                <ThemedView style={styles.container}>
                    <ThemedText type="subtitle" style={styles.subtitle}>Register</ThemedText>

                    <Formik
                        initialValues={{ fullName: "", username: "", email: "", password: "" }}
                        validationSchema={RegisterSchema}
                        onSubmit={(values, { setSubmitting, setErrors }) =>
                            handleRegister(values, setSubmitting, setErrors)
                        }
                    >
                        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
                            <>
                                <ThemedInput
                                    placeholder="Full Name"
                                    value={values.fullName}
                                    onChangeText={handleChange("fullName")}
                                    onBlur={handleBlur("fullName")}
                                    error={touched.fullName && errors.fullName ? errors.fullName : undefined}
                                />
                                <ThemedInput
                                    placeholder="Username"
                                    value={values.username}
                                    onChangeText={handleChange("username")}
                                    onBlur={handleBlur("username")}
                                    error={touched.username && errors.username ? errors.username : undefined}
                                />
                                <ThemedInput
                                    placeholder="Email"
                                    value={values.email}
                                    onChangeText={handleChange("email")}
                                    onBlur={handleBlur("email")}
                                    keyboardType="email-address"
                                    error={touched.email && errors.email ? errors.email : undefined}
                                />
                                <ThemedInput
                                    placeholder="Password"
                                    value={values.password}
                                    onChangeText={handleChange("password")}
                                    onBlur={handleBlur("password")}
                                    secureTextEntry
                                    error={touched.password && errors.password ? errors.password : undefined}
                                />

                                {
                                    registerError && <ThemedText type="error">{registerError} </ThemedText>
                                }

                                {/* Login link */}
                                <View style={styles.LinkContainer}>
                                    <ThemedText type="link" onPress={() => router.push("/login")}>
                                        Already have an account? Login
                                    </ThemedText>
                                </View>

                                {/* Submit button */}
                                <ThemedButton
                                    title={isSubmitting ? "Registering..." : "Register"}
                                    onPress={handleSubmit as any}
                                    disabled={isSubmitting}
                                    style={styles.button}
                                />
                            </>
                        )}
                    </Formik>
                </ThemedView>

                {/* Extra Info */}
                <View style={styles.infoContainer}>
                    <ThemedText type="muted" style={styles.infoText}>Your data is secure</ThemedText>
                    <ThemedText type="muted" style={styles.footerText}>Powered by Waqas Enterprises</ThemedText>
                </View>
            </ThemedView>
        </>
    );
};

export default RegisterPage;

const styles = StyleSheet.create({
    page: { flex: 1, width: "100%", alignItems: "center", justifyContent: "center", paddingHorizontal: 20, paddingTop: 40 },
    Header: { width: "100%", justifyContent: "flex-end", alignItems: "center", gap: 5, marginBottom: 20 },
    subtitle: { fontSize: 20, opacity: 0.8 },
    container: { width: "85%", height: "65%", gap: 15, marginBottom: 20, justifyContent: "center", alignItems: "center" },
    infoContainer: { width: "85%", alignItems: "center", marginTop: 20, gap: 4 },
    infoText: { textAlign: "center", opacity: 0.7 },
    footerText: { textAlign: "center", opacity: 0.6, fontSize: 12 },
    LinkContainer: { width: "100%", alignItems: "flex-end" },
    button: { width: '100%' },
});
