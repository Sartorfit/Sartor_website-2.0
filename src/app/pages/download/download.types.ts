export interface CountryCode {
  code: string;
  name: string;
  dialCode: string;
}

export interface SmsResponse {
  success: boolean;
  message: string;
  error?: string;
}