import { usePage, router } from "@inertiajs/react";
import axios from "axios";
function useAuth() {
  const { auth } = usePage().props;
  const user = auth?.user || null;
  const login = async (email, password) => {
    return new Promise((resolve) => {
      router.post(
        "/login",
        { email, password },
        {
          onSuccess: () => resolve({ success: true }),
          onError: (errors) => resolve({
            success: false,
            error: Object.values(errors)[0]
          })
        }
      );
    });
  };
  const logout = (onSuccess) => {
    router.post(
      route("logout"),
      {},
      {
        onFinish: () => {
          if (onSuccess) onSuccess();
        }
      }
    );
  };
  const sendOTP = async (phone) => {
    try {
      const response = await axios.post("/api/auth/send-otp", { phone });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  };
  const verifyOTP = async (phone, otp) => {
    try {
      const response = await axios.post("/api/auth/verify-otp", {
        phone,
        otp
      });
      if (response.data.success && response.data.redirect) {
        window.location.href = response.data.redirect;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  };
  return { user, login, logout, sendOTP, verifyOTP };
}
export {
  useAuth as u
};
