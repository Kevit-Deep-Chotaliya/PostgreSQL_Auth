export type AuthenticatedRequest = {
    user: {
        sub: number;
        email: string;
        role: string;
    };
};