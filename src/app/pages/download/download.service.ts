import { CountryCode, SmsResponse } from './download.types';

export class DownloadService {
  private static instance: DownloadService;

  private constructor() {}

  static getInstance(): DownloadService {
    if (!DownloadService.instance) {
      DownloadService.instance = new DownloadService();
    }
    return DownloadService.instance;
  }

  getCountryCodes(): CountryCode[] {
    return [
      { code: 'US', name: 'United States', dialCode: '+1' },
      { code: 'GB', name: 'United Kingdom', dialCode: '+44' },
      { code: 'NG', name: 'Nigeria', dialCode: '+234' },
      { code: 'CA', name: 'Canada', dialCode: '+1' },
      { code: 'AU', name: 'Australia', dialCode: '+61' },
      { code: 'DE', name: 'Germany', dialCode: '+49' },
      { code: 'FR', name: 'France', dialCode: '+33' },
      { code: 'IT', name: 'Italy', dialCode: '+39' },
      { code: 'ES', name: 'Spain', dialCode: '+34' },
      { code: 'MX', name: 'Mexico', dialCode: '+52' },
      { code: 'BR', name: 'Brazil', dialCode: '+55' },
      { code: 'ZA', name: 'South Africa', dialCode: '+27' },
      { code: 'KE', name: 'Kenya', dialCode: '+254' },
      { code: 'GH', name: 'Ghana', dialCode: '+233' }
    ];
  }

  async sendDownloadLink(phoneNumber: string, countryCode: string): Promise<SmsResponse> {
    try {
      // Format phone number
      const fullPhoneNumber = `${countryCode}${phoneNumber.replace(/\D/g, '')}`;
      
      // Send SMS via your backend API
      const response = await fetch('https://api.sartor.io/send-download-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: fullPhoneNumber,
          appUrl: 'https://play.google.com/store/apps/details?id=io.sartor',
          iosUrl: 'https://apps.apple.com/app/sartor/id123456789',
          message: 'Download Sartor - Discover Black-Owned Fashion Brands'
        })
      });

      const data = await response.json();
      
      return {
        success: response.ok,
        message: data.message || 'Download link sent successfully! Check your phone.',
        error: data.error
      };
    } catch (error) {
      console.error('Error sending download link:', error);
      
      // For demo/development - simulate success
      if (process.env.NODE_ENV === 'development') {
        return {
          success: true,
          message: '📱 Demo mode: Link would be sent to ' + phoneNumber
        };
      }
      
      return {
        success: false,
        message: 'Failed to send link. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  validatePhoneNumber(phone: string): boolean {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }
}