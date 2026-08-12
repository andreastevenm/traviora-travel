"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div className="min-h-screen bg-sand flex items-center justify-center p-6">
      <div className="bg-white max-w-md w-full rounded-brand shadow-xl p-10 border border-gray-100">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center bg-ocean text-white p-4 rounded-full mb-4 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          </div>
          <h1 className="text-3xl font-heading font-bold text-dark">Traviora Admin</h1>
          <p className="text-gray-500 mt-2">Silakan masuk untuk melanjutkan</p>
        </div>

        <form action={formAction} className="space-y-6">
          {state?.error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-btn text-sm font-medium border border-red-100 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
              {state.error}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700" htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              name="username" 
              className="w-full border-2 border-gray-200 rounded-btn px-4 py-3 focus:outline-none focus:border-ocean transition-colors"
              placeholder="Masukkan username"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700" htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              className="w-full border-2 border-gray-200 rounded-btn px-4 py-3 focus:outline-none focus:border-ocean transition-colors"
              placeholder="Masukkan password"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={isPending}
            className="w-full bg-ocean text-white font-bold rounded-btn py-4 mt-2 hover:bg-blue-700 transition-all shadow-md active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isPending ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            ) : "Masuk ke Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
