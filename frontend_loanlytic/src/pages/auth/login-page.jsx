import {
    Box,
    Card,
    Typography,
    Link,
    Grid,
    Divider,
} from "@mui/material";
import AuthValidationSchema from "../../utils/form/validations/auth/auth-validation-schema";
import { GoogleLogin } from "@react-oauth/google";
import { Formik, Form, Field } from "formik";
import StyledTextField from "../../components/textfields/textfield";
import StyledButton from "../../components/buttons/button";
import useToast from "../../utils/hooks/notif/toast";
import { useEffect } from "react";
import loginPic from "../../assets/login_pic.svg"

const Login = () => {

    const { initialValues, validationSchema } = AuthValidationSchema('login_form');
    const { Toast } = useToast();

    useEffect(() => {
        console.log(validationSchema);
    }, [])

    const handleGoogleLogin = async (oauth_creds) => {

        try {

        } catch (error) {
            console.error(error);
        }

    }

    return (
        <>
            {/* BG */}
            <Box
                sx={{
                    minHeight: "100vh",
                    backgroundColor: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Card
                    sx={{
                        maxWidth: 1200,
                        width: "100%",
                        borderRadius: 4,
                        overflow: "hidden",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                        height: { xs: 'auto', md: '680px' },
                    }}
                >
                    <Grid
                        container
                        sx={{
                            height: '100%',
                            width: '100%',
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            flexWrap: 'nowrap',
                        }}
                    >
                        {/* LEFT - IMAGE PART */}
                        <Grid
                            item
                            xs={12}
                            md={6}
                            sx={{
                                flex: 1,
                                minWidth: 0,
                                p: 0,
                                height: { xs: 300, md: '100%' },
                            }}
                        >
                            <Box
                                component="img"
                                src={loginPic}
                                alt="Hero"
                                sx={{
                                    width: '100%',
                                    height: 800,
                                    objectFit: 'cover',
                                    display: 'block',
                                }}
                            />
                        </Grid>

                        {/* RIGHT - LOGIN FORM PART */}
                        <Grid
                            item
                            xs={12}
                            md={6}
                            sx={{
                                flex: 1,
                                minWidth: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "#fff",
                                p: { xs: 4, md: 6 },
                            }}
                        >
                            <Box sx={{ width: "100%", px: 2 }}>
                                <Typography
                                    textAlign="center"
                                    sx={{
                                        fontWeight: "bold", mb: 2, fontFamily: "Kanit, sans-serif", fontSize: { xs: '1.875rem;', md: '2.8rem;' }
                                    }}
                                >
                                    Loanlytics
                                </Typography>

                                {/* GOOGLE LOGIN BUTTON */}
                                <Box sx={{ mb: 3, mt: 3, display: "flex", justifyContent: "center" }}>
                                    <GoogleLogin
                                        shape="rectangular"
                                        type="standard"
                                        size="large"
                                        width="800px"
                                        text="continue_with"
                                        theme="filled"
                                        cancel_on_tap_outside={true}
                                        onSuccess={(creds_res) => {
                                            handleGoogleLogin(creds_res);
                                        }}
                                        onError={() => {
                                            console.log("Login Failed");
                                        }}
                                    />
                                </Box>

                                {/* TERMS */}
                                <Typography
                                    textAlign="center"
                                    variant="body2"
                                    sx={{
                                        color: "text.secondary",
                                        fontFamily: "Poppins, sans-serif",
                                        fontSize: '0.8rem'
                                    }}
                                >
                                    By continuing, you agree to our&nbsp;
                                    <Link href="#" target="_blank" rel="noopener" underline="hover">
                                        Terms of Service
                                    </Link>
                                    &nbsp;and&nbsp;
                                    <Link href="#" target="_blank" rel="noopener" underline="hover">
                                        Privacy Policy
                                    </Link>
                                </Typography>

                            </Box>
                        </Grid>
                    </Grid>
                </Card>
            </Box>
        </>
    );
}

export default Login
