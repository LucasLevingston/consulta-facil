import { beforeEach, describe, expect, it, vi } from "vitest";
import * as forgotPasswordApiModule from "@/lib/api/auth/forgot-password.api";
import * as googleLoginApiModule from "@/lib/api/auth/google-login.api";
import * as loginApiModule from "@/lib/api/auth/login.api";
import * as magicLinkRequestApiModule from "@/lib/api/auth/magic-link-request.api";
import * as magicLinkVerifyApiModule from "@/lib/api/auth/magic-link-verify.api";
import * as registerApiModule from "@/lib/api/auth/register.api";
import * as resetPasswordApiModule from "@/lib/api/auth/reset-password.api";
import { authRepository } from "./auth.repository";

vi.mock("@/lib/api/auth/forgot-password.api");
vi.mock("@/lib/api/auth/google-login.api");
vi.mock("@/lib/api/auth/login.api");
vi.mock("@/lib/api/auth/magic-link-request.api");
vi.mock("@/lib/api/auth/magic-link-verify.api");
vi.mock("@/lib/api/auth/register.api");
vi.mock("@/lib/api/auth/reset-password.api");

describe("authRepository", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("login", () => {
		it("should call loginApi with credentials", async () => {
			const mockResponse = {
				token: "jwt-token-123",
				user: { id: "user-1", email: "test@example.com" },
			};
			const loginData = {
				email: "test@example.com",
				password: "password123",
			};
			const mockLogin = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(loginApiModule, { partial: true }).loginApi =
				mockLogin as never;

			const result = await authRepository.login(loginData);

			expect(mockLogin).toHaveBeenCalledWith(loginData);
			expect(result).toEqual(mockResponse);
		});

		it("should propagate login errors", async () => {
			const error = new Error("Invalid credentials");
			const mockLogin = vi.fn().mockRejectedValue(error);
			vi.mocked(loginApiModule, { partial: true }).loginApi =
				mockLogin as never;

			await expect(
				authRepository.login({
					email: "test@example.com",
					password: "wrong",
				}),
			).rejects.toThrow("Invalid credentials");
		});
	});

	describe("googleLogin", () => {
		it("should call googleLoginApi with idToken", async () => {
			const mockResponse = {
				token: "jwt-token-456",
				user: { id: "user-2", email: "google@example.com" },
			};
			const mockGoogleLogin = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(googleLoginApiModule, { partial: true }).googleLoginApi =
				mockGoogleLogin as never;

			const result = await authRepository.googleLogin("id-token-xyz");

			expect(mockGoogleLogin).toHaveBeenCalledWith("id-token-xyz");
			expect(result).toEqual(mockResponse);
		});
	});

	describe("register", () => {
		it("should call registerApi with user data", async () => {
			const mockResponse = {
				id: "user-3",
				email: "newuser@example.com",
				name: "New User",
			};
			const registerData = {
				email: "newuser@example.com",
				password: "password123",
				name: "New User",
				role: "PATIENT" as const,
			};
			const mockRegister = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(registerApiModule, { partial: true }).registerApi =
				mockRegister as never;

			const result = await authRepository.register(registerData);

			expect(mockRegister).toHaveBeenCalledWith(registerData);
			expect(result).toEqual(mockResponse);
		});
	});

	describe("forgotPassword", () => {
		it("should call forgotPasswordApi with email", async () => {
			const mockForgotPassword = vi.fn().mockResolvedValue(undefined);
			vi.mocked(forgotPasswordApiModule, { partial: true }).forgotPasswordApi =
				mockForgotPassword as never;

			await authRepository.forgotPassword("test@example.com");

			expect(mockForgotPassword).toHaveBeenCalledWith("test@example.com");
		});

		it("should handle non-existent email gracefully", async () => {
			const mockForgotPassword = vi.fn().mockResolvedValue(undefined);
			vi.mocked(forgotPasswordApiModule, { partial: true }).forgotPasswordApi =
				mockForgotPassword as never;

			await expect(
				authRepository.forgotPassword("nonexistent@example.com"),
			).resolves.toBeUndefined();
		});
	});

	describe("resetPassword", () => {
		it("should call resetPasswordApi with token and new password", async () => {
			const mockResetPassword = vi.fn().mockResolvedValue(undefined);
			vi.mocked(resetPasswordApiModule, { partial: true }).resetPasswordApi =
				mockResetPassword as never;

			await authRepository.resetPassword("reset-token-123", "newpassword456");

			expect(mockResetPassword).toHaveBeenCalledWith(
				"reset-token-123",
				"newpassword456",
			);
		});

		it("should propagate reset password errors", async () => {
			const error = new Error("Token expired");
			const mockResetPassword = vi.fn().mockRejectedValue(error);
			vi.mocked(resetPasswordApiModule, { partial: true }).resetPasswordApi =
				mockResetPassword as never;

			await expect(
				authRepository.resetPassword("expired-token", "newpass"),
			).rejects.toThrow("Token expired");
		});
	});

	describe("magicLinkRequest", () => {
		it("should call magicLinkRequestApi with email", async () => {
			const mockMagicLinkRequest = vi.fn().mockResolvedValue(undefined);
			vi.mocked(magicLinkRequestApiModule, {
				partial: true,
			}).magicLinkRequestApi = mockMagicLinkRequest as never;

			await authRepository.magicLinkRequest("user@example.com");

			expect(mockMagicLinkRequest).toHaveBeenCalledWith("user@example.com");
		});
	});

	describe("magicLinkVerify", () => {
		it("should call magicLinkVerifyApi with token", async () => {
			const mockResponse = {
				token: "jwt-token-789",
				user: { id: "user-4", email: "magic@example.com" },
			};
			const mockMagicLinkVerify = vi.fn().mockResolvedValue(mockResponse);
			vi.mocked(magicLinkVerifyApiModule, {
				partial: true,
			}).magicLinkVerifyApi = mockMagicLinkVerify as never;

			const result = await authRepository.magicLinkVerify("magic-link-token");

			expect(mockMagicLinkVerify).toHaveBeenCalledWith("magic-link-token");
			expect(result).toEqual(mockResponse);
		});

		it("should propagate invalid token errors", async () => {
			const error = new Error("Invalid or expired token");
			const mockMagicLinkVerify = vi.fn().mockRejectedValue(error);
			vi.mocked(magicLinkVerifyApiModule, {
				partial: true,
			}).magicLinkVerifyApi = mockMagicLinkVerify as never;

			await expect(
				authRepository.magicLinkVerify("invalid-token"),
			).rejects.toThrow("Invalid or expired token");
		});
	});
});
