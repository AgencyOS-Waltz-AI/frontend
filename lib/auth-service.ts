'use client'
import { removeUser } from '@/app/(main)/agency/(auth)/helper'
import apiClient from './axiosInstance'
import { handleApiError } from '@/utils/utils'

export const signInWithEmail = async (payload: {
  email: string
  password: string
}) => {
  try {
    const response = await apiClient.post('/auth/login', payload)
    console.log(response, 'response from login')
    return response.data // Return only the relevant data
  } catch (error) {
    handleApiError(error, 'Log-in failed');

  }
}

export const signOut = async () => {
  try {
    const response = await apiClient.post('/auth/logout')
    removeUser()
    return response

  } catch (error) {
    handleApiError(error, 'Log out Failed');

  }
}

export const signUp = async (formData: FormData) => {
  try {
    const response = await apiClient.post('/auth/sign-up', formData)
    return response.data
  } catch (error) {
    handleApiError(error, 'Sign-up failed');

  }
}

export const checkInvitation = async (email: string) => {
  try {
    const response = await apiClient.get(
      `/user/agency-user/by-invited-email/${email}`
    )
    return response.data
  } catch (error) {
    handleApiError(error, 'Error during checkInvitation');
  }
}

export const resendOTP = async (email: string) => {
  try {
    const response = await apiClient.post(`/auth/resend-otp`, { email })
    return response.data

  } catch (error) {
    handleApiError(error, 'Error during resend OTP');

  }
}

export const verifySignUpOTP = async (data: { email: string; otp: string }) => {
  try {
    const response = await apiClient.post(`/auth/verify-otp`, data)
    return response.data
  } catch (error) {
      handleApiError(error, 'Error during send OTP');
  }
}

export const updatePassword = async (oldPassword: string, newPassword: string) => {
  try {
    const payload = {
      old_password: oldPassword,
      new_password: newPassword
    }

    const response = await apiClient.post(`/auth/update-password`, payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Updating Password');

  }
}

export const resetPasswordByAccessToken = async (newPassword: string, accessToken: string,refreshToken:string) => {
  try {
    const payload = {
      access_token: accessToken,
      refresh_token: refreshToken,
      passowrd: newPassword
    }

    const response = await apiClient.post(`/auth/update-password-by-access-token`, payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Updating Password');

  }
}

export const sendResetPasswordEmail = async (email: string) => {
  try {
    const payload = {
    email
    }

    const response = await apiClient.post(`/auth/reset-password`, payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Sending Email');

  }
}

export const updateEmail =async(newEmail:"string",password:"string")=>{
const payload={
  new_email:newEmail,
  current_password:password
}
  try {
    const response = await apiClient.post('/auth/update-email', payload);
    return { success: true, data: response };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Error unlinking user provider:', error);
    const message =
      error.response?.data?.detail?.replace(/401:|500:|404:/g, '') ||
      error.response?.data?.message ||
      'Failed to unlink user provider';

    return { success: false, unlinkError: message };
  }

}

export const inviteTeamMembers = async (emails: string[]) => {
  try {
    const payload = {
      emails,
    };

    const response = await apiClient.post(`/invitations/send-invite`, payload);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Error Sending Invites');
  }
};
