import type { UserInterface } from "@/interfaces/common";

export interface SessionTokenInterface {
    token: string;
    /** ISO time the token stops working (tokens live 5 hours). */
    expires_at: string;
}

export interface LoginResponseInterface extends SessionTokenInterface {
    user: UserInterface;
}

/** `GET /auth/me`: the user plus the projects they can see. */
export interface MeInterface extends UserInterface {
    projects?: { id: string; name: string; status: string }[];
}

export interface ResetPasswordPayloadInterface {
    email: string;
    token: string;
    password: string;
    password_confirmation: string;
}

export interface ChangePasswordPayloadInterface {
    current_password: string;
    password: string;
    password_confirmation: string;
}
