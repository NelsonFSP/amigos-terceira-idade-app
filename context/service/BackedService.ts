import { UserModel } from "@/model/UserModel";
import {
    Appointment,
    AuthResponse,
    // filepath: d:\Documentos\Projetos\vs_codeprojects\Typescript\amigos-terceira-idade-app-main_v2\context\service\BackendService.ts
    BackendAdapter,
    Connection,
    CreateAppointmentRequest,
    Interest,
    Invitation,
    LoginRequest,
    UpdateProfileRequest,
    UserProfile,
    UserSuggestion
} from "../adapter/BackendAdapter";

export class BackendService implements BackendAdapter {
    private baseUrl: string;
    private accessToken: string | null = null;

    constructor(baseUrl: string = process.env.REACT_APP_API_URL || "http://localhost:3000") {
        this.baseUrl = baseUrl;
    }

    private async request<T>(method: string, endpoint: string, data?: unknown): Promise<T> {
        const headers: HeadersInit = {
            "Content-Type": "application/json",
        };

        if (this.accessToken) {
            headers["Authorization"] = `Bearer ${this.accessToken}`;
        }

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method,
            headers,
            body: data ? JSON.stringify(data) : undefined,
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        return response.json();
    }

    // Health Check
    async healthCheck(): Promise<void> {
        await this.request("GET", "/health");
    }

    // Authentication
    async register(data: UserModel): Promise<AuthResponse> {
        const response = await this.request<AuthResponse>("POST", "/auth/register", data);
        this.accessToken = response.data.access_token;
        return response;
    }

    async login(data: LoginRequest): Promise<AuthResponse> {
        const response = await this.request<AuthResponse>("POST", "/auth/login", data);
        this.accessToken = response.data.access_token;
        return response;
    }

    async refreshTokens(refreshToken: string): Promise<AuthResponse> {
        const response = await this.request<AuthResponse>("POST", "/auth/refresh", { refreshToken });
        this.accessToken = response.data.access_token;
        return response;
    }

    // Appointments
    async createAppointment(data: CreateAppointmentRequest): Promise<Appointment> {
        return this.request<Appointment>("POST", "/appointments", data);
    }

    async getAppointments(): Promise<Appointment[]> {
        return this.request<Appointment[]>("GET", "/appointments");
    }

    async getUpcomingAppointments(): Promise<Appointment[]> {
        return this.request<Appointment[]>("GET", "/appointments/upcoming");
    }

    async getAppointmentDetails(appointmentId: number): Promise<Appointment> {
        return this.request<Appointment>("GET", `/appointments/${appointmentId}`);
    }

    async acceptAppointment(appointmentId: number): Promise<void> {
        await this.request("POST", `/appointments/${appointmentId}/accept`);
    }

    async declineAppointment(appointmentId: number): Promise<void> {
        await this.request("POST", `/appointments/${appointmentId}/decline`);
    }

    async cancelAppointment(appointmentId: number): Promise<void> {
        await this.request("POST", `/appointments/${appointmentId}/cancel`);
    }

    // Invitations
    async getSentInvitations(): Promise<Invitation[]> {
        return this.request<Invitation[]>("GET", "/invitations/sent");
    }

    async getReceivedInvitations(): Promise<Invitation[]> {
        return this.request<Invitation[]>("GET", "/invitations/received");
    }

    // Interests
    async getInterests(): Promise<Interest[]> {
        return this.request<Interest[]>("GET", "/interests");
    }

    async getInterestDetails(interestId: number): Promise<Interest> {
        return this.request<Interest>("GET", `/interests/${interestId}`);
    }

    // Connections/Matching
    async createConnection(userId: number): Promise<Connection> {
        return this.request<Connection>("POST", "/connections", { userId });
    }

    async getConnections(): Promise<Connection[]> {
        return this.request<Connection[]>("GET", "/connections");
    }

    async acceptConnection(connectionId: number): Promise<void> {
        await this.request("POST", `/connections/${connectionId}/accept`);
    }

    async rejectConnection(connectionId: number): Promise<void> {
        await this.request("POST", `/connections/${connectionId}/reject`);
    }

    async getSuggestions(): Promise<UserSuggestion[]> {
        return this.request<UserSuggestion[]>("GET", "/suggestions");
    }

    // Users
    async getUserProfile(userId: string): Promise<UserProfile> {
        return this.request<UserProfile>("GET", `/users/${userId}`);
    }

    async updateUserProfile(userId: string, data: UpdateProfileRequest): Promise<UserProfile> {
        return this.request<UserProfile>("PUT", `/users/${userId}`, data);
    }

    async deactivateAccount(): Promise<void> {
        await this.request("POST", "/users/deactivate");
    }
}