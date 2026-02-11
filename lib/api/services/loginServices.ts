import apiService from '../service';


export interface LoginResponse {
    emailId: string;
    organization: string;
    accessToken: string;
   
}



export interface LoginRequest {
    emailId?: string;
    password?: string;
   
}

export const loginService = {
    // Get all locations (paginated)
    Login: async (data: LoginRequest) => {
            return apiService.post<LoginResponse>('/user/login', data);
    },

    
};
