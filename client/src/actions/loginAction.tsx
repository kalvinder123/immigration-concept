import { loginApi } from "../services/authService";
import { tokenUtil } from "../utils/token";

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    const response = await loginApi({ email, password });
    const { token, applicationId, sectionSlug, stepSlug } = response.data;
    tokenUtil.set(token);
    if (applicationId && sectionSlug) {
      const target = stepSlug || 'sponsor-employment-status';
      window.location.href = `/applications/${applicationId}/questionnaire/${sectionSlug}/${target}`;
    } else {
      window.location.href = "/dashboard";
    }

    return { error: null };
  } catch (err: any) {
    return { error: err.response?.data?.message || "Invalid credentials" };
  }
}