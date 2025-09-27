export type LoginModel = {
  email: string;
  password: string;
};

export type RegisterModel = LoginModel & {
  firstName: string;
  lastName: string;
  confirmPassword: string;
};

export type SuccessResponse<T> = {
  status: 'success';
  token?: string;
  data: T;
};

export type ErrorResponse = {
  status: 'error' | 'fail';
  message: string;
};

export type RegisterResponse =
  | SuccessResponse<{
      user: {
        firstName: string;
        lastName: string;
        email: string;
      };
    }>
  | ErrorResponse;

export type LoginResponse =
  | (SuccessResponse<{
      user: {
        firstName: string;
        lastName: string;
        email: string;
      };
    }> & { token: string })
  | ErrorResponse;
