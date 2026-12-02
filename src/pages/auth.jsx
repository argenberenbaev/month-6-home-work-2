import {useAppSearchParams} from '../shared/hooks/use-app-search-params.js'
import {LoginForm, RegisterForm} from '../modules/Auth'

export function AuthPage() {
    const { get } = useAppSearchParams()

    const mode = get('step') || 'login'

    const forms = {
        login: <LoginForm />,
        register: <RegisterForm />,
    }

    return forms[mode]
}
