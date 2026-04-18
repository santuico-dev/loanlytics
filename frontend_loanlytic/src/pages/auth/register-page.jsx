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

const Register = () => {

    const { initialValues, validationSchema } = AuthValidationSchema('register_form');
    const { Toast } = useToast();

    const handleLogin = async (creds) => {
        try {

        } catch (error) {
            console.error(error);
        }
    }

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
                    backgroundColor: "#B9F8CF",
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
                                src=''
                                alt="Hero"
                                sx={{
                                    width: '100%',
                                    height: '100%',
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
                                    Register
                                </Typography>

                                <Formik
                                    initialValues={initialValues}
                                    validationSchema={validationSchema}
                                    onSubmit={(values) => handleLogin(values)}
                                >
                                    {({ isValid, values }) => (
                                        <Form>
                                            {/* FIRST & LAST NAME */}
                                            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                                                <Field name="first_name">
                                                    {({ field, meta }) => (
                                                        <StyledTextField
                                                            field={{
                                                                ...field,
                                                                onChange: (e) =>
                                                                    field.onChange(
                                                                        e
                                                                    ),
                                                            }}
                                                            meta={meta}
                                                            id={"first_name"}
                                                            placeholder={'Jarvin'}
                                                            type={"text"}
                                                            variant="outlined"
                                                        />
                                                    )}
                                                </Field>
                                                <Field name="last_name">
                                                    {({ field, meta }) => (
                                                        <StyledTextField
                                                            field={{
                                                                ...field,
                                                                onChange: (e) =>
                                                                    field.onChange(
                                                                        e
                                                                    ),
                                                            }}
                                                            meta={meta}
                                                            id={"last_name"}
                                                            placeholder={'Doe'}
                                                            type={"text"}
                                                            variant="outlined"
                                                        />
                                                    )}
                                                </Field>
                                            </Box>

                                            {/* BIRTH DATE */}
                                            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                                                <Field name="birth_date">
                                                    {({ field, meta }) => (
                                                        <StyledTextField
                                                            field={{
                                                                ...field,
                                                                onChange: (e) =>
                                                                    field.onChange(
                                                                        e
                                                                    ),
                                                            }}
                                                            meta={meta}
                                                            id={"birth_date"}
                                                            type={"date"}
                                                            variant="outlined"
                                                        />
                                                    )}
                                                </Field>
                                            </Box>

                                            {/* EMAIL */}
                                            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                                                <Field name="email">
                                                    {({ field, meta }) => (
                                                        <StyledTextField
                                                            field={{
                                                                ...field,
                                                                onChange: (e) =>
                                                                    field.onChange(
                                                                        e
                                                                    ),
                                                            }}
                                                            meta={meta}
                                                            id={"email"}
                                                            type={"email"}
                                                            placeholder={'jarvindoe@sample.com'}
                                                            variant="outlined"
                                                        />
                                                    )}
                                                </Field>
                                            </Box>

                                            {/* PASSWORD AND CONFIRM PASSWORD */}
                                            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                                                <Field name="password">
                                                    {({ field, meta }) => (
                                                        <StyledTextField
                                                            field={{
                                                                ...field,
                                                                onChange: (e) =>
                                                                    field.onChange(
                                                                        e
                                                                    ),
                                                            }}
                                                            meta={meta}
                                                            id={"password"}
                                                            placeholder={'Password'}
                                                            type={"password"}
                                                            variant="outlined"
                                                        />
                                                    )}
                                                </Field>
                                                <Field name="password_confirmation">
                                                    {({ field, meta }) => (
                                                        <StyledTextField
                                                            field={{
                                                                ...field,
                                                                onChange: (e) =>
                                                                    field.onChange(
                                                                        e
                                                                    ),
                                                            }}
                                                            meta={meta}
                                                            id={"password_confirmation"}
                                                            placeholder={'Confirm Password'}
                                                            type={"password"}
                                                            variant="outlined"
                                                        />
                                                    )}
                                                </Field>
                                            </Box>

                                            {/* LOGIN BUTTON */}
                                            <Box sx={{ mb: 3 }}>
                                                <StyledButton
                                                    fullWidth
                                                    buttonLabel={"Register"}
                                                    isLoading={false}
                                                    disabled={!isValid || Object.values(values).some(values => values === '')}
                                                    type={"submit"}
                                                    variant={"contained"}
                                                    sx={{ backgroundColor: "#2AA63E" }}
                                                />
                                            </Box>

                                            {/* IS EMPLOYER */}
                                            <Box sx={{ mb: 8 }}>
                                                <Typography textAlign="center" mt={3} sx={{ fontFamily: 'Poppins, sans-serif', textDecoration: 'underline' }}>
                                                    <Link href="/Login" sx={{ color: "#087071", fontWeight: 600 }}>
                                                        Already have an account?
                                                    </Link>
                                                </Typography>
                                            </Box>
                                        </Form>
                                    )}
                                </Formik>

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
                                    By registering, you agree to our&nbsp;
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

export default Register
