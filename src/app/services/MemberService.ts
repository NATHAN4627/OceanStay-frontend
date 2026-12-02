import { apiBase } from "../../lib/config";
import type {
  LoginInput,
  Member,
  ProfileInput,
  SignupInput,
} from "../../lib/types";
import axios, { normalizeApiError } from "./api";

export type MemberResponse = Omit<Member, "memberAddress" | "memberImage"> &
  Partial<Pick<Member, "memberAddress" | "memberImage">>;
type SessionResponse = { member: MemberResponse };

export function memberProfile(member: MemberResponse): Member {
  return {
    _id: member._id,
    memberNick: member.memberNick,
    memberPhone: member.memberPhone,
    memberType: member.memberType,
    memberStatus: member.memberStatus,
    memberAddress: member.memberAddress ?? "",
    memberImage: member.memberImage ?? "",
  };
}

class MemberService {
  private readonly path: string;

  constructor() {
    this.path = apiBase;
  }

  public async getMember(signal?: AbortSignal): Promise<Member> {
    try {
      const url = `${this.path}/member/info`;
      const result = await axios.get<SessionResponse>(url, { signal });
      return memberProfile(result.data.member);
    } catch (error) {
      throw normalizeApiError(error);
    }
  }

  public async login(input: LoginInput): Promise<Member> {
    try {
      const url = `${this.path}/login`;
      const result = await axios.post<SessionResponse>(url, {
        memberPhone: input.memberPhone,
        memberPassword: input.memberPassword,
      });
      return memberProfile(result.data.member);
    } catch (error) {
      throw normalizeApiError(error);
    }
  }

  public async signup(input: SignupInput): Promise<Member> {
    try {
      const url = `${this.path}/signup`;
      const result = await axios.post<SessionResponse>(url, {
        memberNick: input.memberNick,
        memberPhone: input.memberPhone,
        memberPassword: input.memberPassword,
      });
      return memberProfile(result.data.member);
    } catch (error) {
      throw normalizeApiError(error);
    }
  }

  public async logout(): Promise<{ logout: boolean }> {
    try {
      const url = `${this.path}/logout`;
      const result = await axios.post<{ logout: boolean }>(url, {});
      return result.data;
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }

  public async updateMember(input: ProfileInput): Promise<Member> {
    try {
      const url = `${this.path}/member/update`;
      const { memberImage, ...fields } = input;
      const data = new FormData();

      for (const [key, value] of Object.entries(fields)) {
        if (value !== undefined) data.append(key, value);
      }
      if (memberImage) data.append("memberImage", memberImage);

      const result = await axios.post<MemberResponse>(url, data);
      return memberProfile(result.data);
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }
}

export default MemberService;
