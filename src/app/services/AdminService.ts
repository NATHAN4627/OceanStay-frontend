import { apiBase } from "../../lib/config";
import type { Member, MemberStatus, PageQuery } from "../../lib/types";
import { memberProfile, type MemberResponse } from "./MemberService";
import axios, { normalizeApiError } from "./api";

export interface AdminOptions {
  memberStatuses: MemberStatus[];
  pageSize: number;
}

class AdminService {
  private readonly path: string;

  constructor() {
    this.path = apiBase;
  }

  public async getOptions(signal?: AbortSignal): Promise<AdminOptions> {
    try {
      const url = `${this.path}/admin/options`;
      const result = await axios.get<AdminOptions>(url, { signal });
      return result.data;
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }

  public async getMembers(
    input: PageQuery,
    signal?: AbortSignal,
  ): Promise<Member[]> {
    try {
      const query = new URLSearchParams({
        page: String(input.page),
        limit: String(input.limit),
      });
      const url = `${this.path}/admin/members?${query}`;
      const result = await axios.get<MemberResponse[]>(url, { signal });
      return result.data.map(memberProfile);
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }

  public async updateMemberStatus(
    id: string,
    memberStatus: MemberStatus,
  ): Promise<Member> {
    try {
      const url = `${this.path}/admin/members/status/${encodeURIComponent(id)}`;
      const result = await axios.post<MemberResponse>(url, { memberStatus });
      return memberProfile(result.data);
    } catch (error) {
      throw normalizeApiError(error, true);
    }
  }
}

export default AdminService;
