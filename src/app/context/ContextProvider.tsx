import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Swal from "sweetalert2";
import type {
  LoginInput,
  Member,
  ProfileInput,
  SignupInput,
} from "../../lib/types";
import { useAppDispatch } from "../hooks";
import { clearAdmin } from "../screens/adminPage/slice";
import { clearOrders } from "../screens/ordersPage/slice";
import { sessionExpired, sessionRejected } from "../services/api";
import MemberService from "../services/MemberService";

const memberService = new MemberService();

function showAuthSuccess(titleText: string) {
  void Swal.fire({
    titleText,
    icon: "success",
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
  });
}

interface Globals {
  authMember: Member | null;
  checkingSession: boolean;
  authOpen: boolean;
  openAuth: () => void;
  closeAuth: () => void;
  signIn: (input: LoginInput) => Promise<void>;
  signUp: (input: SignupInput) => Promise<void>;
  signOut: () => Promise<boolean>;
  updateProfile: (input: ProfileInput) => Promise<void>;
}

export const GlobalsContext = createContext<Globals | null>(null);

export function ContextProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const [authMember, setAuthMember] = useState<Member | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);

  const clearSession = useCallback(() => {
    setAuthMember(null);
    dispatch(clearOrders());
    dispatch(clearAdmin());
  }, [dispatch]);

  useEffect(() => {
    const controller = new AbortController();
    memberService
      .getMember(controller.signal)
      .then((member) => {
        if (!controller.signal.aborted) setAuthMember(member);
      })
      .catch(() => {
        if (!controller.signal.aborted) clearSession();
      })
      .finally(() => {
        if (!controller.signal.aborted) setCheckingSession(false);
      });
    window.addEventListener(sessionExpired, clearSession);

    return () => {
      controller.abort();
      window.removeEventListener(sessionExpired, clearSession);
    };
  }, [clearSession]);

  async function signIn(input: LoginInput) {
    setAuthMember(await memberService.login(input));
    setAuthOpen(false);
    showAuthSuccess("Signed in successfully.");
  }

  async function signUp(input: SignupInput) {
    setAuthMember(await memberService.signup(input));
    setAuthOpen(false);
    showAuthSuccess("Account created successfully.");
  }

  async function signOut() {
    if (!window.confirm("Are you sure you want to sign out?")) return false;

    try {
      await memberService.logout();
    } catch (error) {
      if (!sessionRejected(error)) throw error;
    }
    clearSession();
    showAuthSuccess("Signed out successfully.");
    return true;
  }

  async function updateProfile(input: ProfileInput) {
    const profile = await memberService.updateMember(input);
    setAuthMember((current) =>
      current?._id === profile._id ? profile : current,
    );
  }

  return (
    <GlobalsContext.Provider
      value={{
        authMember,
        checkingSession,
        authOpen,
        signIn,
        signUp,
        signOut,
        updateProfile,
        openAuth: () => setAuthOpen(true),
        closeAuth: () => setAuthOpen(false),
      }}
    >
      {children}
    </GlobalsContext.Provider>
  );
}
