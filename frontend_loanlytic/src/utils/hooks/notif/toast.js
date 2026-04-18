import { useSnackbar } from "notistack"

const useToast = () => {

    const { enqueueSnackbar } = useSnackbar();

    const Toast = (toast_msg, toast_type = 'error', options = { preventDuplicate: true, autoHideDuration: 3000, anchorOrigin: { vertical: 'top', horizontal: 'center' } }) => {
        enqueueSnackbar(toast_msg, {
            variant: toast_type,
            ...options
        })
    }

    return { Toast };

}

export default useToast
