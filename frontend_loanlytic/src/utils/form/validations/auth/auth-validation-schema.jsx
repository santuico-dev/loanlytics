import * as Yup from "yup";

export default function AuthValidationSchema(form_key) {

    if (!form_key) return;

    const auth_form_config = {
        login_form: {
            initialValues: {
                email: '',
                password: ''
            },
            validationSchema: Yup.object().shape({
                email: Yup.string()
                    .required("Email is required")
                    .email("Email must be a valid email"),
                password: Yup.string()
                    .required("Password is required")
            }),
        },

        register_form: {
            initialValues: {
                first_name: '',
                last_name: '',
                birth_date: '',
                bank_amount: '', // TOTAL AMOUNT IN BANK

                email: '',
                password: '',
                password_confirmation: ''
            },
            validationSchema: Yup.object().shape({
                first_name: Yup.string()
                    .required("First name is required"),
                last_name: Yup.string()
                    .required("Last name is required"),
                birth_date: Yup.string()
                    .required("Birth date is required"),
                bank_amount: Yup.string()
                    .required("Bank amount is required"),
                email: Yup.string()
                    .required("Email is required")
                    .email("Email must be a valid email"),
                password: Yup.string()
                    .required("Password is required")
                    .min(8, "Password must be at least 8 characters"),
                password_confirmation: Yup.string()
                    .required("Password confirmation is required")
                    .oneOf([Yup.ref('password'), null], "Passwords must match")
            }),
        }
    }
    return auth_form_config[form_key];
}

