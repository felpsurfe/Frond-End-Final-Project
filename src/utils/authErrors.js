export function getAuthErrorMessage(
    err,
    fallback = 'Ocorreu um erro na autenticação.'
) {
    const code = err?.code || '';

    switch (code) {
        case 'auth/invalid-email':
            return 'O endereço de email não é válido.';
        case 'auth/weak-password':
            return 'A palavra-passe é demasiado curta. Usa pelo menos 6 caracteres.';
        case 'auth/email-already-in-use':
            return 'Este email já está associado a uma conta.';
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
            return 'Email ou palavra-passe incorretos.';
        case 'auth/too-many-requests':
            return 'Demasiadas tentativas falhadas. Aguarda alguns minutos e tenta novamente.';
        case 'auth/network-request-failed':
            return 'Falha de ligação à rede. Verifica a tua internet e tenta novamente.';
        default:
            return fallback;
    }
}