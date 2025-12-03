import { IBill } from "@/hooks/useBills";

export interface IBillResponse {
    success: boolean;
    data: IBill;
}